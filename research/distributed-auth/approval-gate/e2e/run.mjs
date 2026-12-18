// CI-only browser regression: real pinned Kratos + Chromium WebAuthn authenticator.
// This harness has no Connect, production account, Cloudflare or vault credentials.
import { createServer, request } from 'node:http';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';

const { chromium }=createRequire(process.env.PLAYWRIGHT_PACKAGE_JSON)('@playwright/test');
const origin='http://localhost:18455', backend='http://127.0.0.1:18456';
const image='oryd/kratos:v26.2.0@sha256:2a13bb8d362c7a7ae33bd7c0f5168aee46921f15c916a06346db91c06dc76643';
const root=mkdtempSync(join(tmpdir(),'passkey-e2e-')),name='passkey-e2e-'+process.pid;
const output=process.env.E2E_OUTPUT||join(root,'evidence');mkdirSync(output,{recursive:true});
mkdirSync(join(root,'config'));mkdirSync(join(root,'data'));chmodSync(join(root,'data'),0o777);
const schema={type:'object',properties:{traits:{type:'object',properties:{email:{type:'string',format:'email','ory.sh/kratos':{credentials:{passkey:{display_name:true}}}}},required:['email'],additionalProperties:false}},required:['traits']};
const config={dsn:'sqlite:///var/lib/kratos/db.sqlite?_fk=true',serve:{public:{base_url:origin+'/',host:'0.0.0.0',port:4433},admin:{host:'127.0.0.1',port:4434}},selfservice:{default_browser_return_url:origin+'/',allowed_return_urls:[origin+'/'],methods:{password:{enabled:false},oidc:{enabled:false},passkey:{enabled:true,config:{rp:{display_name:'Disposable browser test',id:'localhost',origins:[origin]}}}},flows:{error:{ui_url:origin+'/ui/error'},login:{ui_url:origin+'/ui/login'},registration:{ui_url:origin+'/ui/registration',after:{passkey:{hooks:[{hook:'session'}]}}},settings:{ui_url:origin+'/ui/settings'},logout:{after:{default_browser_return_url:origin+'/'}}}},session:{lifespan:'1h',cookie:{same_site:'Lax'}},log:{level:'error',leak_sensitive_values:false},secrets:{cookie:[randomBytes(32).toString('hex')],cipher:[randomBytes(16).toString('hex')]},identity:{default_schema_id:'default',schemas:[{id:'default',url:'file:///etc/config/kratos/schema.json'}]},courier:{smtp:{connection_uri:'smtp://127.0.0.1:1'}}};
writeFileSync(join(root,'config','kratos.json'),JSON.stringify(config));writeFileSync(join(root,'config','schema.json'),JSON.stringify(schema));
function docker(args){const r=spawnSync('docker',args,{encoding:'utf8'});if(r.status!==0)throw new Error('docker '+args[0]+' failed: '+r.stderr);return r.stdout}
const mounts=['-v',join(root,'config')+':/etc/config/kratos:ro','-v',join(root,'data')+':/var/lib/kratos'];
const html=readFileSync(new URL('../ui.html',import.meta.url));let browser,server;
const errors=[];
try{
 docker(['run','--rm',...mounts,image,'migrate','sql','-e','--yes','--config','/etc/config/kratos/kratos.json']);
 docker(['run','-d','--name',name,'-p','127.0.0.1:18456:4433',...mounts,image,'serve','--config','/etc/config/kratos/kratos.json','--dev']);
 let ready=false;for(let i=0;i<60;i++){try{ready=(await fetch(backend+'/health/ready')).ok;if(ready)break}catch{}await new Promise(r=>setTimeout(r,500))}assert.ok(ready,'Kratos readiness');
 server=createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.url==='/api/meta'){res.setHeader('Content-Type','application/json');return res.end(JSON.stringify({email:'owner@example.test'}))}
  if(req.url==='/'||req.url.startsWith('/ui/')){res.setHeader('Content-Type','text/html');return res.end(html)}
  const path=req.url==='/api/session'?'/sessions/whoami':req.url;
  if(!path.startsWith('/self-service/')&&!path.startsWith('/sessions/')){res.writeHead(404);return res.end()}
  const upstream=request(backend+path,{method:req.method,headers:{...req.headers,host:'localhost:18455'}},r=>{res.writeHead(r.statusCode,r.headers);r.pipe(res)});
  upstream.on('error',()=>{res.writeHead(503);res.end('{}')});req.pipe(upstream);
 });await new Promise(r=>server.listen(18455,r));
 browser=await chromium.launch();const context=await browser.newContext({viewport:{width:390,height:844},recordVideo:{dir:output}});const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 const cdp=await context.newCDPSession(page);await cdp.send('WebAuthn.enable');const {authenticatorId}=await cdp.send('WebAuthn.addVirtualAuthenticator',{options:{protocol:'ctap2',transport:'internal',hasResidentKey:true,hasUserVerification:true,isUserVerified:true,automaticPresenceSimulation:true}});
 await page.goto(origin+'/ui/registration');await page.getByRole('button',{name:'Continue',exact:true}).click();await page.getByRole('button',{name:'Create passkey',exact:true}).waitFor();await page.screenshot({path:join(output,'01-ready-to-create.png')});
 await page.getByRole('button',{name:'Create passkey',exact:true}).click();await page.getByRole('heading',{name:'Ready for a request'}).waitFor({timeout:15000});
 const enrolled=await page.evaluate(async()=>{const r=await fetch('/sessions/whoami');const s=await r.json();return {status:r.status,active:s.active,email:s.identity?.traits.email,methods:s.authentication_methods?.map(m=>m.method)}});
 assert.equal(enrolled.status,200);assert.equal(enrolled.active,true);assert.equal(enrolled.email,'owner@example.test');assert.ok(enrolled.methods.includes('passkey'));assert.equal((await cdp.send('WebAuthn.getCredentials',{authenticatorId})).credentials.length,1);await page.screenshot({path:join(output,'02-enrolled.png')});
 await context.clearCookies();await page.goto(origin+'/ui/login');await page.getByRole('button',{name:'Sign in with passkey',exact:true}).click();await page.getByRole('heading',{name:'Ready for a request'}).waitFor({timeout:15000});
 const signedIn=await page.evaluate(async()=>{const r=await fetch('/sessions/whoami');const s=await r.json();return {status:r.status,active:s.active,email:s.identity?.traits.email,methods:s.authentication_methods?.map(m=>m.method)}});assert.equal(signedIn.status,200);assert.equal(signedIn.active,true);assert.equal(signedIn.email,'owner@example.test');assert.ok(signedIn.methods.includes('passkey'));assert.deepEqual(errors,[]);await page.screenshot({path:join(output,'03-signed-in.png')});
 await context.close();console.log('PASS: real Kratos enrollment and fresh sign-in completed with a Chromium virtual authenticator; no browser exceptions.');
}catch(e){if(browser){for(const context of browser.contexts())for(const page of context.pages()){await page.screenshot({path:join(output,'failure.png')}).catch(()=>{});writeFileSync(join(output,'failure.txt'),(await page.locator('#message').textContent().catch(()=>''))+'\n'+errors.join('\n'))}}throw e}
finally{await browser?.close();if(server)await new Promise(r=>server.close(r));spawnSync('docker',['rm','-f',name],{stdio:'ignore'});}
