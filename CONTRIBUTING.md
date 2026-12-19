# Contributing

GitHub contributions are open to everyone. A hosted invite is needed only
to create an account on the hosted dashboard. Contributions are submitted
under the repository's [Apache License 2.0](LICENSE).

For an ordinary bug, open a GitHub issue with the Monitrail version or commit,
what you expected, and what happened. Use synthetic examples that someone
else can try locally. Send security findings through the
[private reporting channel](SECURITY.md).

To propose a code change, fork the repository, create a branch, and open a
pull request against `main`. Start with the [project instructions](AGENTS.md)
and [local setup](README.md#local-setup). The
[implementation plan](docs/06-implementation-plan.md) and
[decision log](docs/07-decision-log.md) explain the supported behavior.
Discuss changes to scope, quotas, or incident thresholds with the
maintainer before implementing them.

Describe the behavior your change affects and how you tested it. If an existing
test missed the bug, a regression test helps reviewers verify the fix. For UI changes,
also check the affected screen at 360 px. The [pull request workflow](.github/workflows/ci.yml)
runs both builds, tests, security scans, and browser checks with synthetic
configuration.
