---
name: "AppleIntelligenceReportingProcessingService"
summary: "Probably turns local records of Apple Intelligence and Siri activity into reporting data. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleIntelligenceReportingProcessing.framework/Versions/A/XPCServices/AppleIntelligenceReportingProcessingService.xpc/Contents/MacOS/AppleIntelligenceReportingProcessingService"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleIntelligenceReportingProcessingService

Probably turns local records of Apple Intelligence and Siri activity into reporting data. Apple does not document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AppleIntelligenceReportingProcessingService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleIntelligenceReportingProcessingService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleIntelligenceReportingProcessingService%3A%20&process=AppleIntelligenceReportingProcessingService) |

## What it does

This XPC service in the private framework AppleIntelligenceReportingProcessing has read-only access to Biome, the system's local store of activity events, and links CoreAnalytics, SiriAnalytics and SiriInstrumentation, which suggests usage or diagnostic reporting. No source found shows whether it has a part in the Apple Intelligence Report in System Settings.

**History.** The Apple Wiki lists the AppleIntelligenceReporting and AppleIntelligenceReportingProcessing private frameworks from OS version 26.0 on, according to a search result; the page itself could not be opened.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleintelligencereporting.processing"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleIntelligenceReportingProcessing.framework/Versions/A/XPCServices/AppleIntelligenceReportingProcessingService.xpc/Contents/MacOS/AppleIntelligenceReportingProcessingService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 11. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.biome.read-only`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.xpc.domain-extension`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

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

## Discuss AppleIntelligenceReportingProcessingService

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleIntelligenceReportingProcessingService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleIntelligenceReportingProcessingService%3A%20&process=AppleIntelligenceReportingProcessingService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleIntelligenceReportingProcessingService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleintelligencereportingprocessingservice.md)
