---
name: "intelligencecontextd"
summary: "Gathers context about the user and device state from various sources for other parts of macOS."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/IntelligenceFlowContextRuntime.framework/Versions/A/intelligencecontextd"
kind: agent
launchd_labels: ["com.apple.intelligencecontextd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# intelligencecontextd

Gathers context about the user and device state from various sources for other parts of macOS.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Intelligence, Siri, Shortcuts |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about intelligencecontextd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligencecontextd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligencecontextd%3A%20&process=intelligencecontextd) |

## What it does

A launchd agent for the logged-in user, it offers services for general context, UI context and entity feeds, and its man page points to intelligenceflowd as related. Its entitlements cover Siri settings, Shortcuts, calendars, contacts, HomeKit, location, on-device model inference and screen capture without a prompt, which is part of Apple's signed build but does not show when or whether the screen is captured.

**History.** Its man page is dated June 10, 2024.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.intelligenceflow.intelligencecontextd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IntelligenceFlowContextRuntime.framework/Versions/A/intelligencecontextd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceWillow`.
- **Entitlements:** 61, among them private user data (6), protected system storage (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.intelligenceflow.context`, `com.apple.intelligenceflow.contextIntelligence`, `com.apple.intelligenceflow.contextTool`.
- **Network:** Its entitlements allow outgoing connections, but which servers it contacts, if any, is not documented.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow.overridable`, `com.apple.private.tcc.manager.access.read`, `com.apple.security.personal-information.calendars`

**Protected system storage:** `com.apple.private.security.storage.SiriReferenceResolution`, `com.apple.private.security.storage.SiriVocabulary`, `com.apple.rootless.storage.shortcuts`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.QuartzCore.global-capture`, `com.apple.TapToRadarKit.service-access`, `com.apple.application-identifier`, `com.apple.assertiond.system-shell`, `com.apple.assistant.settings`, `com.apple.callkit`, `com.apple.developer.homekit`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.generativeexperiences.agentMediaStore`, `com.apple.intelligenceplatform.Knosis`, `com.apple.intelligenceplatform.View`, `com.apple.intelligenceplatform.knosis.indexes.read-only`, `com.apple.intents.intents-helper`, `com.apple.linkd.registry`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.place_inference`, `com.apple.mediaremote.device-info`, `com.apple.mediaremote.remote-control-discovery`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.live-entities.read`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assistant.settings`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.contextkit.request-external-content`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.dmd.policy`, `com.apple.private.homekit`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.xpc.launchd.app-server`, `com.apple.proactive.eventtracker`, `com.apple.runningboard.launchprocess`, `com.apple.security.application-groups`, `com.apple.shortcuts.stepwise-execution`, `com.apple.shortcuts.variable-injection`, `com.apple.siri.VoiceShortcuts.xpc`, `com.apple.siri.device_resolution`, `com.apple.siri.inference.EntityMatcher.useSensitiveLogging`, `com.apple.siri.location`, `com.apple.trial.client`, `com.apple.videotoolbox.hardwarevideodecoder`, `platform-application`

</details>

## launchd jobs

- `com.apple.intelligencecontextd` (agent): `/System/Library/LaunchAgents/com.apple.intelligencecontextd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [intelligenceplatformd High CPU on macOS Tahoe](https://coreguard.app/insights/apple-intelligence-daemons-mac/) (coreguard.app, 2026-07-11): Compares the related intelligence daemons, by the vendor of a Mac health monitor.
2. [intelligencecontextd(8) man page](https://keith.github.io/xcode-man-pages/intelligencecontextd.8.html) (keith.github.io): Online copy of Apple's man page.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss intelligencecontextd

Seen it use too much CPU, or know what is missing here? [Open an issue about intelligencecontextd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligencecontextd%3A%20&process=intelligencecontextd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligencecontextd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/intelligencecontextd.md)
