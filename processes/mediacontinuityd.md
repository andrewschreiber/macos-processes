---
name: "mediacontinuityd"
summary: "Handles coexistence between Continuity features, which let a Mac work together with other Apple devices."
summary_basis: documented
path: "/usr/libexec/mediacontinuityd"
kind: agent
launchd_labels: ["com.apple.mediacontinuityd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mediacontinuityd

Handles coexistence between Continuity features, which let a Mac work together with other Apple devices.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mediacontinuityd)

## Is mediacontinuityd a virus?

The genuine mediacontinuityd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mediacontinuityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mediacontinuityd`.

## What does mediacontinuityd do?

Its man page does not say which Continuity features it covers or how it coordinates them. This launchd agent runs as the logged-in user, should not be started by hand, offers one Mach service, com.apple.mediacontinuitykit.coex, and links Apple's MediaContinuityKit framework.

**Starts.** On demand.

**Connected with.** Continuity.

**History.** The man page, dated January 31, 2025, says it first appeared in macOS 16.0, but macOS 15's successor shipped as macOS 26.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.mediacontinuitykit.coex`.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.sandbox.profile:embedded`
- `platform-application`

</details>

## launchd jobs

- `com.apple.mediacontinuityd` (agent): `/System/Library/LaunchAgents/com.apple.mediacontinuityd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about mediacontinuityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediacontinuityd%3A%20&process=mediacontinuityd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediacontinuityd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
