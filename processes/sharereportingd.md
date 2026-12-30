---
name: "sharereportingd"
summary: "Probably a background agent that handles reports about shared iCloud content; Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/sharereportingd"
kind: agent
launchd_labels: ["com.apple.sharereportingd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sharereportingd

Probably a background agent that handles reports about shared iCloud content; Apple does not document it.

macOS 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/sharereportingd)

## Is sharereportingd a virus?

The genuine sharereportingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sharereportingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sharereportingd`.

## What does sharereportingd do?

This per-user launchd agent offers one Mach service, com.apple.sharereportingd, can schedule background work, and links CoreAnalytics, Apple's analytics framework. What it reports, to whom, and which app calls it are not known.

**Starts.** On demand.

**History.** A GitHub pull request for a third-party tool (OleksandrKrupko/mac-os-debloat, number 30) lists its launchd job as new in macOS 27.0, absent in macOS 26.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.sharereportingd`.
- **Network:** Probably Apple's iCloud servers, judging by its iCloud entitlements and CloudKit framework; what it sends or receives is not known.

<details><summary>All 7 entitlements</summary>

**Network and iCloud**

- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-services`

**Other**

- `application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.daemon-container`
- `platform-application`

</details>

## launchd jobs

- `com.apple.sharereportingd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.sharereportingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about sharereportingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sharereportingd%3A%20&process=sharereportingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sharereportingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
