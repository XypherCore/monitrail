# Monitrail

**A XypherCore Project · Open source under Apache License 2.0**

Monitrail monitors website uptime and response time. It records outages and
recoveries, delivers alerts, and gives site owners a public status page they
can share. The Aelvon portfolio uses it to publish its own status history.

[Open Monitrail][live] · [View Aelvon status][status] · [Browse source][source] ·
[Read the Apache 2.0 license][license]

## What it does

- Schedule HTTP checks and see the latest status, response times and incident
  history in a dashboard.
- Receive alerts through Telegram, Slack, Discord or a webhook when an outage
  or recovery is confirmed.
- Publish a status page with current health, 30 days of availability and recent
  incidents. The owner chooses whether to show a monitor’s URL.

## How it works

A Next.js app on Vercel manages accounts, monitors and public status pages.
Cloudflare Cron sends a tick to a private Queue. The Worker claims due checks
through a signed API and submits the results. The web app applies the
incident rules and records the results in PostgreSQL on Supabase. The checker
runs without database credentials. If checks stop arriving, Monitrail shows
**Unknown**.
[Architecture and operating limits][architecture]

## What we verified

The hosted build passed 1,056 automated tests and the production browser and
storage checks. The browser suite covered signed-in navigation, a 360 px
layout, and access control. [GitHub CI run][ci] · [Verification log][log]

A December 18 capture showed both Aelvon and Monitrail healthy at five-minute
intervals, with zero incidents and no missing check receipts in that snapshot.
The maintainer reported an Aelvon monitor reaching **Up in 64 seconds** in a
setup attempt. The formal onboarding target calls for three qualifying
first-time trials. The maintainer approved public release with the available
evidence. The original 14-day window still has gaps in its saved check records,
so there is no verified 14-day reliability score to quote. [Verification log][log]

## Profile copy

**XypherCore**

> Monitrail is an Apache 2.0-licensed website monitor by XypherCore. It tracks uptime
> and response time, alerts on confirmed incidents, and publishes shareable
> status pages. The live Aelvon status page shows it in use.

[GitHub repository][source] · [Live project][live] · [Aelvon status][status]

**Aelvon**

> The Aelvon portfolio is monitored by Monitrail, an open-source uptime tool
> by XypherCore. Its public status page shows current health, availability
> history and recent incidents.

[Aelvon portfolio][portfolio] · [Aelvon status][status] · [Monitrail source][source]

The hosted dashboard uses invite-only sign-up. Public status pages and
open-source contributions are open to everyone. [Request a hosted invite][invite] ·
[Self-hosting guide][self-hosting]

[live]: https://monitrail.duckdns.org/
[status]: https://monitrail.duckdns.org/status/op-loki
[portfolio]: https://aelvon.vercel.app/
[source]: https://github.com/XypherCore/monitrail
[license]: ../LICENSE
[architecture]: 02-trd.md#architecture
[ci]: https://github.com/XypherCore/monitrail/actions/runs/49537206924
[log]: phase-11-verification.md
[self-hosting]: ../README.md#self-hosting
[invite]: ../README.md
