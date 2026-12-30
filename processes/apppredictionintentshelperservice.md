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

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AppPredictionIntentsHelperService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppPredictionIntentsHelperService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppPredictionIntentsHelperService%3A%20&process=AppPredictionIntentsHelperService) |

## What it does

This XPC service in the private AppPredictionFoundation framework has no launchd job of its own. A 2025 third-party interface analysis found methods that create an event intent from start and end dates and return a localized string for a link; its links to EventKit, Intents and LinkMetadata fit that, but no Apple description was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.proactive.AppPredictionIntentsHelperService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppPredictionFoundation.framework/Versions/A/XPCServices/AppPredictionIntentsHelperService.xpc/Contents/MacOS/AppPredictionIntentsHelperService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.intents.extension.discovery`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.geoservices`, `platform-application`, `seatbelt-profiles`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AppPredictionIntentsHelperService

Seen it use too much CPU, or know what is missing here? [Open an issue about AppPredictionIntentsHelperService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppPredictionIntentsHelperService%3A%20&process=AppPredictionIntentsHelperService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppPredictionIntentsHelperService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/apppredictionintentshelperservice.md)
