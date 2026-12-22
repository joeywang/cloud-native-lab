# Cloud Native Lab

[Try the interactive lab](https://joeywang.github.io/cloud-native-lab/). Pick a workload and introduce a second deployment writer or a release mismatch. Download the resulting contract to reproduce the findings offline.

## Check a workload

Node.js 22, no package install or cloud access required. From the repository root:

```sh
node lab.mjs sample web > workload.json
node lab.mjs check workload.json
node lab.mjs sample worker | node lab.mjs check -
node test.mjs
```

Profiles: `web`, `worker`, `job`, `static`. Change `observed` in the file and rerun the check: it should fail until you reconcile the release evidence. Exit codes: 0 pass, 1 findings, 2 input or usage error.

## Contract v1

Use one document per workload and environment. Name the teams responsible for build, manifest, runtime, rollback and data. Specify exactly one deployment writer, desired and observed release IDs, rollback instructions and dependencies. `slo` is a success percentage; `budget` is a monthly USD ceiling. Only web needs a listening port. Exceptions record an owner, reason and future UTC expiry date (YYYY-MM-DD); they do not suppress failures.

The browser and CLI share `docs/policy.mjs`. Examples are synthetic. A pass checks the supplied declarations, not actual cloud state, authorization, rollback viability or service health. There is no deployment integration. Keep real contracts outside the public repository.
