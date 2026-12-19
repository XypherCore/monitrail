# Release roadmap

Current source is public under Apache License 2.0. The hosted service uses
GitHub or Google sign-in and a single-use invitation for each new account. GitHub
Releases is the distribution channel for this application. Its tagged source
archives contain both the web app and the checker. The npm workspaces are
private and do not need a package registry. See the [public beta release][beta]
and [license].

| Version | Phase | Work and stopping point |
| --- | --- | --- |
| `v0.1.0-beta.1` | Phase 11 deployment | Released. The hosted beta is live with invite-only signups, and the MIT source is public. |
| Hosted beta update | Phase 11 beta rollout | Deployed on December 15 with saved-login navigation, mobile sign-in, dashboard readability, device time display and project branding. |
| `v1.0.0` | Phase 11 source release | Owner approved public release of the deployed version and waived the remaining proof and trial gates for closeout. |
| `v1.0.1` | License and invite information | Current source moves to Apache License 2.0. Public pages explain how to request a hosted invite. The MIT tags remain unchanged. |

The [verification log][phase11] records the checks performed and the limits
of the available evidence. The [showcase](showcase.md) is ready to share.
GitHub Releases carries the public version and source archives.

Public hosted registration requires the owner's hosting and admission
decision under [the existing hosting policy][hosting]. Keep the approved
invitation flow during Phase 11. Use [the runbook][trials] to send a private
code to each trial participant.

[beta]: https://github.com/XypherCore/monitrail/releases/tag/v0.1.0-beta.1
[license]: ../LICENSE
[phase11]: phase-11-verification.md
[hosting]: 02-trd.md#hosting-terms
[trials]: phase-11-runbook.md#inner-circle-setup-trials
