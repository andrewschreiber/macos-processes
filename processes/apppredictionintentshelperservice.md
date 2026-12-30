---
name: "AppPredictionIntentsHelperService"
summary: "Probably helps Apple's app prediction system build intents, such as for a calendar event, and look up app link text."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppPredictionFoundation.framework/Versions/A/XPCServices/AppPredictionIntentsHelperService.xpc/Contents/MacOS/AppPredictionIntentsHelperService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppPredictionIntentsHelperService

Probably helps Apple's app prediction system build intents, such as for a calendar event, and look up app link text.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/apppredictionintentshelperservice)

## Is AppPredictionIntentsHelperService a virus?

The genuine AppPredictionIntentsHelperService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.proactive.AppPredictionIntentsHelperService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppPredictionFoundation.framework/Versions/A/XPCServices/AppPredictionIntentsHelperService.xpc/Contents/MacOS/AppPredictionIntentsHelperService`.

## What does AppPredictionIntentsHelperService do?

This XPC service in the private AppPredictionFoundation framework has no launchd job of its own. A 2025 third-party interface analysis found methods that create an event intent from start and end dates and return a localized string for a link; its links to EventKit, Intents and LinkMetadata fit that, but no Apple description was found.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Other**

- `com.apple.intents.extension.discovery`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.ts.geoservices`
- `platform-application`
- `seatbelt-profiles`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AppPredictionIntentsHelperService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppPredictionIntentsHelperService%3A%20&process=AppPredictionIntentsHelperService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppPredictionIntentsHelperService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
