import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('./ui.html', import.meta.url), 'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const initial = {id:'test-flow',ui:{action:'https://auth-review.aloes.io/self-service/registration?flow=test-flow',nodes:[{attributes:{name:'csrf_token',value:'test-csrf'}}]}};
async function browser(){
 const elements=new Map();const queue=[{status:200,data:{email:'owner@example.test'}},{status:200,data:initial}];const calls=[];
 const get=id=>{if(!elements.has(id))elements.set(id,{textContent:'',disabled:false,hidden:true});return elements.get(id)};
 const context=vm.createContext({document:{getElementById:get},location:{pathname:'/ui/registration',search:'',origin:'https://auth-review.aloes.io',assign:p=>calls.push({redirect:p})},URL,URLSearchParams,Uint8Array,Date,JSON,DOMException,atob,btoa,setInterval:()=>0,navigator:{credentials:{create:async()=>{throw new DOMException('Cancelled','NotAllowedError')}}},fetch:async(path,options)=>{calls.push({path,options});const r=queue.shift();assert.ok(r,'Unexpected HTTP request');return {ok:r.status<300,status:r.status,json:async()=>r.data}}});
 await vm.runInContext(source,context);return {context,get,queue,calls};
}
// Pinned Kratos returns 400 with a new UI at the profile -> passkey transition.
test('enrollment advances on Kratos 400 UI without reporting failure',async()=>{
 const b=await browser();b.queue.push({status:400,data:{...initial,ui:{...initial.ui,nodes:[...initial.ui.nodes,{attributes:{name:'passkey_create_data',value:JSON.stringify({credentialOptions:{publicKey:{challenge:'AA',user:{id:'AA'}}},displayNameFieldName:'traits.email'})}}],messages:[{id:1040009,type:'info',text:'Please choose a credential to authenticate yourself with.'}]}}});
 await b.get('auth-form').onsubmit({preventDefault(){}});
 assert.equal(b.get('auth-button').textContent,'Create passkey');assert.equal(b.get('message').textContent,'');assert.match(b.get('description').textContent,/Ready to create/);assert.equal(b.get('auth-button').disabled,false);
 assert.equal(JSON.parse(b.calls.at(-1).options.body).method,'profile');
 await b.get('auth-form').onsubmit({preventDefault(){}});
 assert.match(b.get('message').textContent,/cancelled or timed out/);assert.equal(b.calls.length,3,'cancelled WebAuthn must not submit a credential');
});
test('403 and 500 remain failures even when body contains UI',async()=>{
 const b=await browser();for(const status of [403,500]){b.queue.push({status,data:initial});await assert.rejects(vm.runInContext('api("/self-service/registration",{},true)',b.context),e=>e.status===status)}
});
test('400 validation errors are displayed and keep Continue when no challenge exists',async()=>{
 const b=await browser();b.queue.push({status:400,data:{...initial,ui:{...initial.ui,nodes:[{attributes:{name:'traits.email'},messages:[{type:'error',text:'Email is required.'}]}]}}});
 await b.get('auth-form').onsubmit({preventDefault(){}});assert.equal(b.get('auth-button').textContent,'Continue');assert.equal(b.get('message').textContent,'Email is required.');
});
