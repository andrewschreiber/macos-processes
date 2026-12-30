---
name: "CoreSpotlightService"
summary: "Probably a per-user helper for Core Spotlight, which lets apps add their content to an on-device search index."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreSpotlight.framework/CoreSpotlightService"
kind: agent
launchd_labels: ["com.apple.corespotlightservice"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CoreSpotlightService

Probably a per-user helper for Core Spotlight, which lets apps add their content to an on-device search index.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/corespotlightservice)

## Is CoreSpotlightService a virus?

The genuine CoreSpotlightService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CoreSpotlightService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreSpotlight.framework/CoreSpotlightService`.

## What does CoreSpotlightService do?

This launchd agent in Apple's CoreSpotlight framework offers the Mach service com.apple.corespotlightservice and links the SpotlightDaemon framework. We found no source for its exact job or how it shares work with the separate process corespotlightd.

**Starts.** On demand.

**Connected with.** Spotlight, Search inside apps that use Core Spotlight.

**History.** A list of launchd services generated on macOS 10.15 Catalina already includes its job; we found no source for its first appearance.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 9, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.corespotlightservice`.

<details><summary>All 9 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.kernel.override-cpumon`

**Other**

- `com.apple.apfs.unlock`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.memory.ownership_transfer`
- `com.apple.private.roots-installed-read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.symptom_diagnostics.report`
- `platform-application`

</details>

## Files

- `~/Library/Metadata/CoreSpotlight`: Holds the per-user and per-app Core Spotlight indexes; the source does not say this process uses them. ([source](https://eclecticlight.co/2026/07/04/spotlight-and-core-spotlight-are-different/))

## launchd jobs

- `com.apple.corespotlightservice` (agent): `/System/Library/LaunchAgents/com.apple.corespotlightservice.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about CoreSpotlightService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CoreSpotlightService%3A%20&process=CoreSpotlightService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CoreSpotlightService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
