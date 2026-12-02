# Release roadmap

The source is public under MIT. The hosted beta uses GitHub or Google sign-in
and a single-use invitation for each new account during the trial. GitHub
Releases is the distribution channel for this application. Its tagged source
archives contain both the web app and the checker. The npm workspaces are
private and do not need a package registry. See the [public beta release][beta]
and [license][mit].

| Version | Phase | Work and stopping point |
| --- | --- | --- |
| `v0.1.0-beta.1` | Phase 11 deployment | Released. The hosted beta is live with invite-only signups, and the MIT source is public. |
| `v0.1.0-beta.2` | Phase 11 public beta readiness | Fix repeat invite issuance and verify the operator steps. Use the released beta for the three first-monitor trials. Review their feedback before rolling out the dashboard, time zone and branding changes. Verify the additive database migration, production build, mobile and keyboard flows, security checks and CI for the release commit. Record the hosted smoke check and stop before promoting the beta to a release candidate. |
| `v1.0.0-rc.1` | Phase 11 proof and acceptance | Reconcile the capture gap, or start a fresh proof with uninterrupted evidence. Score 14 consecutive clean days under the existing rules, review every incident, and verify that all three first attempts reach Up in under 120 seconds. Publish the measured case study. Check the release candidate against the installed beta and rehearse upgrading and rolling back. Stop for candidate review. |
| `v1.0.0` | Stable source release | Promote the accepted candidate once its required checks are green on the exact release commit. Publish the stable GitHub release with upgrade notes, known limits and the security reporting link. Verify the published tag and its source archives. |

The proof that started November 28 could first be assessed after December 12
at 18:21 IST. The GitHub captures leave an uncovered interval on December 1.
The stable date depends on whether separately retained evidence fills that
interval. If it cannot be filled, stable needs a fresh 14-day proof after
capture continuity is restored. There are still three real onboarding trials
to record. See the [Phase 11 verification log][phase11].

For performance during beta and release candidate verification, repeat the
existing browser audits on the same routes and device profile. Compare route
performance with the beta, investigate regressions on the dashboard and
monitor detail, and report the measured scores alongside the first healthy
check times from real trials. The synthetic Lighthouse scores measure page
performance. The trials measure the full setup journey.

Public hosted registration requires the owner's hosting and admission
decision under [the existing hosting policy][hosting]. Keep the approved
invitation flow during Phase 11. Use [the runbook][trials] to send a private
code to each trial participant.

[beta]: https://github.com/XypherCore/monitrail/releases/tag/v0.1.0-beta.1
[mit]: ../LICENSE
[phase11]: phase-11-verification.md
[hosting]: 02-trd.md#hosting-terms
[trials]: phase-11-runbook.md#inner-circle-setup-trials
