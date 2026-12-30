---
name: "symptomsd-distributed"
summary: "Provides services for Apple's private Symptom Framework, according to its man page, which does not specify them."
summary_basis: documented
path: "/usr/libexec/symptomsd-distributed"
kind: agent
launchd_labels: ["com.apple.symptomsd.distributed-agent"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# symptomsd-distributed

Provides services for Apple's private Symptom Framework, according to its man page, which does not specify them.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/symptomsd-distributed)

## Is symptomsd-distributed a virus?

The genuine symptomsd-distributed is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.symptomsd-distributed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/symptomsd-distributed`.

## Can I disable symptomsd-distributed?

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does symptomsd-distributed do?

It runs as a per-user launchd agent, although its man page calls it a daemon. It links the private SymptomDistribution framework. Its entitlements cover multicast networking and private browsing for application services, so it probably finds or talks to other devices nearby. Apple does not confirm this. The man page says there are no configuration options and that users should not run it manually.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 4, among them Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow multicast networking and browsing for application services. This suggests discovery of nearby devices. No source found says what it connects to or what it sends.

<details><summary>All 4 entitlements</summary>

**Network and iCloud**

- `com.apple.developer.networking.multicast`

**Other**

- `application-identifier`
- `com.apple.private.application-service-browse`
- `com.apple.security.script-restrictions`

</details>

## launchd jobs

- `com.apple.symptomsd.distributed-agent` (agent): `/System/Library/LaunchAgents/com.apple.symptomsd.distributed-agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about symptomsd-distributed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=symptomsd-distributed%3A%20&process=symptomsd-distributed) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22symptomsd-distributed%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
