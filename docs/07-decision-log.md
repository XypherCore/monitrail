# 07 — Decision Log (rev 2)

Records how the second-model review of rev 1 was resolved, so agents do not
reopen settled questions. The owner may change any decision; change the docs
first, then the code.

## Verified facts (Nov 2026) and corrections
- Cloudflare Workers Free: 50 subrequests per invocation, 6 connections
  awaiting headers, 10 ms CPU per cron invocation, 5 cron triggers. Review
  was right.
- Neon Free: 100 CU-hours per project, 0.25 CU minimum, scale-to-zero cannot
  be disabled, **0.5 GB storage per project**. The review said 1 GB; that
  was wrong. Its polling math was right.
- Vercel Hobby is for personal, non-commercial use; cron is about once a
  day. Review was right.
- Phase 5 replaced the provisional cap of 50. The rev 1 estimate of 200
  monitors was withdrawn before benchmarking.
- Border token contrast was 1.36:1; the review was right. Fixed with
  `--border-strong`.

## Adopted
- **Source release**: private during development, open source at deployment
  in Phase 11. Hosted signups remain invite-only through dogfood.
- **Phase 3b**: the owner approved the delta report. Use a fresh disposable
  Supabase target with synthetic fixtures and preserve the existing Neon
  database. The approved report records the auth compatibility and SSRF
  scope gates.
- **SSRF transport**: one guard, two profiles. Web profile validates the
  address at connect time, never follows redirects, fails closed. Slack and
  Discord URLs are host-allowlisted. Worker rebinding risk is documented,
  bounded (status and latency only), and covered by a daily DNS recheck and
  an egress test.
- **IDOR on associations**: composite foreign keys plus same-transaction
  ownership checks; cross-user attach, replace, publish and unlink tests.
- **Duplicate and out-of-order results**: leases, single-use attempt IDs,
  config revisions, per-monitor row locks, server-computed `ok`.
  Phase 5 requires the current unexpired lease. The attempt and lease share
  an ID. Worker start times within the existing clock-skew allowance are
  bounded to the observed lease window.
- **Terminal redirects**: a redirect status without a Location header is
  evaluated as the received 3xx status. Supplied destinations are guarded.
- **Neon polling and capacity**: database moves to Supabase Free by default
  (Neon Launch is the paid fallback); Worker budget math and a benchmark
  replace the old estimate.
- **Exactly-once alerts**: impossible against third parties, so the design is
  an outbox with at-least-once delivery, `event_id` and backoff.
- **Abuse limits**: numbers set, enforced atomically, invite-only signup.
  Phase 10 adds the owner-approved shared budget of 60 authenticated
  management writes per hour per user and a separate budget of three
  account-deletion attempts per hour.
- **Telegram**: one-time-code linking from the destination chat.
- **Public cache**: tagged caching, 60 s maximum staleness, mutation-time
  invalidation, revocation tests that prime the cache first.
- **Signing**: canonical string with method, path, timestamp, nonce, body
  hash.
- **Deletion**: explicit cascade table and a populated-account test.
- **Checker contract**: the claim returns immutable config; the server
  computes `ok`; method and timeout are fixed, not configurable.
- **Free checker scheduling**: the one-minute Cron sends a fixed marker to
  a private Cloudflare Queue. The consumer runs the signed check tick and
  discards markers older than one scheduling interval. The owner selected
  this path after direct Cron exceeded its CPU budget and the disposable
  Queue consumer completed full batches. The integrated staging run and
  database load test support the approved global cap of 40 monitors.
- **Pause, resume, edit semantics**: one `is_paused` flag, `config_rev`,
  explicit incident closure reasons, no recovery alerts on closure.
  Phase 4 owner decisions keep the next scheduled check on interval-only
  edits and require saving a URL that passes validation before resuming a
  blocked monitor. Resume and URL or expected-status changes restart the
  existing 10-minute wait for a first result.
- **OAuth, CSRF, `next`**: provider-ID account identity, no email linking,
  Origin checks, same-origin `next` only.
- **Secrets**: AES-GCM envelope with key IDs and rotation, HTTPS-only
  webhooks, URL masking, allowlisted error categories.
- **Dead checker**: Unknown state, heartbeat, `/api/health`, independent
  GitHub Actions check.
- **Retry timing, first-result journey, incident timestamps**: PRD, flow and
  state machine now agree; observed onset and confirmation are separate.
- **Availability**: time-based, coverage-aware, with worked examples, so a
  dead checker cannot produce a fake 100%.
- **Dashboard freshness**: the owner chose to exclude the full trailing
  gap once a monitor becomes Unknown, preserving confirmed incident time.
  Unknown links to that monitor's check history. The dashboard and detail
  refresh once per minute in a visible tab.
- **Latency definitions**, bucket sizes and no-data rendering.
- **Maintenance**: idempotent endpoint, defined caller, no rollups needed.
  The owner approved a 45-second DNS budget with six concurrent validations,
  pausing on DNS errors and per-host timeouts, and deferring unfinished
  batch work. Yearly cleanup keeps open incidents, recently resolved
  incidents, and the event establishing pause state at the retention
  boundary. The daily invocation runs at 03:17 UTC.
- **Storage**: budget and 90% health failure.
- **Phase 9 framework security patch**: pin Next.js 16.4.6 after the build
  and npm audit identified advisories affecting the previous 16.4.3 pin.
  Official release notes and package compatibility were checked before
  installation. [Patched release](https://github.com/vercel/next.js/releases/tag/v16.4.6).
- **Hostname and blocklist semantics**, including redirect hops.
- **Service capabilities** separated from the user DAL.
- **Status-page cardinality, projection, precedence, slug lifecycle.**
- **Public status page decisions**: all paused or blocked means Unknown
  with a note that no monitors are active. Recent incidents are the newest
  10 overlapping the last 30 days. Losing the final monitor makes the page
  a draft. The owner approved the reserved slug list in doc 05.
- **Alert subscriptions and webhook payload v1.**
- **Alert delivery decisions**: retry uncertain acknowledgments with the
  same event ID. Back off by 11, 22, 44, 88, and 176 minutes, with a
  six-hour cutoff starting at eligibility for recovery. A destination
  change requires a new verified channel. Generic webhook tests send
  a separate versioned `alert.test` event.
- **Schedule**: build and proof are separate milestones; only the owner
  changes scope; missed-check metric is defined.
- **Privacy scope**: applies to the maintainer, not end-user data.
- **Phase 11 launch**: the owner approved Vercel Hobby for personal,
  non-commercial, unmonetized, invite-only dogfood, Cloudflare Free, a fresh
  Supabase Free project, the existing MIT license and
  `monitrail.duckdns.org`. Source release follows verified deployment.
  The owner excluded the previously proposed client site. Dogfood covers
  the Aelvon portfolio and Monitrail itself.
- **Proof rules**: fixed five-minute slots from each monitor's proof start,
  server acceptance timestamps, one result per slot and 60 seconds' grace.
  Each 24-hour proof day requires less than 1% missed slots per monitor and
  across the fleet. Slots intersecting a pause are excluded. Configuration
  changes restart the run. The human first-monitor timer stops at the
  first healthy result. These measurement rules do not change scheduling.
- **Human trial timing**: the owner selected the visible login page as the
  starting point, with the invite already available to the person. Timing
  includes sign-in, monitor creation and waiting for the first healthy
  result to appear. Three distinct human trials remain required.
- **Phase 11 cadence correction**: the first live encrypted preflight
  showed 361–363-second receipt gaps for five-minute monitors. The owner
  approved scheduling settled checks from the consumed due time's interval
  grid, skipping missed times instead of replaying a backlog. The next due
  time is strictly after database acceptance. The existing 60-second
  acceptance-relative confirmation rule remains unchanged. After a
  confirmation settles, its due time anchors subsequent normal checks;
  no extra historical schedule is persisted. This changes scheduling,
  not the strict proof thresholds, quotas or incident thresholds.
- **Automatic proof capture**: the owner approved encrypted GitHub Actions
  snapshots so collection continues while the operator's laptop is off.
  A separate signed read-only endpoint exports only two configured
  monitors over a server-owned 24-hour window. Database credentials stay
  out of GitHub. The proof encryption key stays out of Vercel. GitHub
  receives the encryption key and dedicated export key. The web runtime
  receives the dedicated export key and selected IDs. Snapshots are
  encrypted before artifact upload.

## Modified rather than adopted as written
- Rollups: removed entirely for v1 (30-day raw retention covers every window),
  which also removes the aggregation-lifecycle and percentile-merge issues.
- Per-check DNS lookups in the Worker: not done (they would consume the
  subrequest budget); replaced by web-side validation plus compensating
  controls.

## Public release sign-off

- The owner accepted the existing evidence for the `v1.0.0` source release
  and project closeout. The 14-day receipt-based proof and three qualifying
  timed onboarding trials were waived as release gates. The verification log
  keeps their measured status, so neither is reported as passed.
- The MIT release covers the deployed app and checker source. Hosted access
  continues under the approved invite-only configuration. The separate
  account-saved time zone preview is outside this release.

## Apache 2.0 and hosted invites

- The owner selected Apache License 2.0 for new distributions beginning
  with `v1.0.1`. Published `v1.0.0` and earlier source remain available
  under their original MIT terms.
- The hosted landing and login pages explain invitation-only account
  creation and link to the maintainer’s public alias for requests.
  Contributing and self-hosting are open to anyone.

## Remaining owner decisions
1. Hosting and commercial status must be reconsidered before opening public
   signups (doc 02, "Hosting terms"). The launch choices above cover the
   personal, invite-only dogfood period.
