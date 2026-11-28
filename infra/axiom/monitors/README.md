# Axiom monitors

Each JSON file is an Axiom monitor definition for the `/v2/monitors` API.
`apply.mjs` creates a monitor when no monitor of the same name exists, and
updates the existing one otherwise.

```bash
AXIOM_API_TOKEN=xaat-... NOTIFIER_IDS=id1,id2 \
  node infra/axiom/monitors/apply.mjs --dry-run
```

Monitor policy:

- Notify on 5xx, telemetry freshness, OAuth token requests unavailable, and
  per-instance event-loop stall and saturation. Latency, event-loop p99
  pressure, and memory pressure stay visible in Axiom without notifying until
  they have a clear action.
- Keep 401/403/404 in the low-severity auth/client-noise monitor.
- Use `notifyByGroup` so service/route/status groups stay visible.
- Use `triggerAfterNPositiveResults` / `triggerFromNRuns` for noisy signals.
- Keep `notifierIds` empty in committed JSON; inject them through
  `NOTIFIER_IDS`. Only monitors marked `"notify": true` receive them; the
  apply sends every other monitor an empty list. Mark a monitor only when
  someone should act on it.
- Query compute is a monthly organization allowance, and monitors stop
  evaluating once it is used up. Each run scans `rangeMinutes` of data, so the
  daily cost scales with `rangeMinutes × 1440 / intervalMinutes`. Run a
  monitor only as often as its signal can change: a once-a-day snapshot needs
  a daily interval, not an hourly one, and a rate needs no 1-minute interval
  when a 5-minute delay is acceptable.
- Alert separately on REST route latency and MCP POST latency. Never aggregate
  long-lived MCP GET/SSE completion durations into request latency.
- Keep latency thresholds on an `http.server.request.duration` bucket boundary
  (`HTTP_REQUEST_DURATION_BOUNDARIES_MS` in `libs/observability`). Linear
  in-bucket interpolation otherwise turns one request below the threshold into
  a p95 above it (2752 ms read as 4875 ms with the default 2500/5000 buckets).
- Cumulative metrics need a per-process `service.instance.id`. Without it,
  replicas share one series and their interleaved totals read as counter
  resets, which shows up as phantom traffic.
- Alert on telemetry freshness so an empty error query cannot masquerade as a
  healthy service.
- Treat a continuously full DBOS retention batch as backlog even while the
  sweeper is successfully deleting rows.

The `previousNames` and `notify` fields are local metadata consumed by
`apply.mjs` to update old monitors by name and to choose which monitors
notify. They are stripped before sending to Axiom.

`enabled: false` and `disabledReason` are also local metadata. They keep
Collector-only monitors reviewable without deploying guaranteed no-data alerts
before the custom public-OTLP Collector and its self-telemetry are deployed.
