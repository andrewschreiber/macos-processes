---
name: "diagnosticextensionsd"
summary: "Gathers diagnostic files for Apple's feedback reporting tools, in the background for the logged-in user."
summary_basis: documented
path: "/usr/libexec/diagnosticextensionsd"
kind: agent
launchd_labels: ["com.apple.diagnosticextensionsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diagnosticextensionsd

Gathers diagnostic files for Apple's feedback reporting tools, in the background for the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Feedback Assistant |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about diagnosticextensionsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticextensionsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticextensionsd%3A%20&process=diagnosticextensionsd) |

## What it does

launchd runs it as a user agent, not a root daemon; its man page lists no configuration options and says not to run it manually. Its HomeKit and other entitlements suggest it can also work with a user's other Apple devices, but the man page does not say so.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diagnosticextensionsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diagnosticextensionsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple's feedback tools probably could not gather some or all diagnostic files for a report. (inferred)

## Why it gets busy

- Probably when a feedback report is being prepared. Apple says Feedback Assistant collects and attaches diagnostic files automatically, but its guide does not name this process. ([inferred](https://support.apple.com/es-lamr/guide/feedback-assistant/fbad45b5bb25/5.1/mac/27))
- Probably when a feedback report requests Device Diagnostics from another device, which Apple says starts immediately after the device is added. ([inferred](https://support.apple.com/es-lamr/guide/feedback-assistant/fbad45b5bb25/5.1/mac/27))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, `kTCCServiceWillow`.
- **Entitlements:** 51, among them private user data (1), protected system storage (1), kernel and hardware (1), Network and iCloud (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.diagnosticextensionsd.session`, `com.apple.diagnosticextensionsd.sharing-wakeup`, `com.apple.private.alloy.ded-idswake`.
- **Network:** No source lists its connections. Its entitlements allow outgoing connections, CloudKit, Apple's identity messaging service and nearby device discovery, probably some of them to reach other devices or upload diagnostics.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`

**Kernel and hardware:** `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.security.ts.cloudkit-client`

**Other:** `application-identifier`, `com.apple.CompanionLink`, `com.apple.DiagnosticExtensions.extensionHost`, `com.apple.EnhancedLoggingState.client`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.appletv.pbs.mediaremote`, `com.apple.application-identifier`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.developer.homekit.background-mode`, `com.apple.diagnosticextensionsd.xpcclient`, `com.apple.duet.activityscheduler.allow`, `com.apple.nano.nanoregistry`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.enhancedloggingd.bug-session-status`, `com.apple.private.enhancedloggingd.file-uploader`, `com.apple.private.followup`, `com.apple.private.homekit`, `com.apple.private.logging.preferences`, `com.apple.private.notificationcenter-system`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.application-group-support`, `com.apple.security.ts.identity-services-client`, `com.apple.security.ts.tmpdir`, `com.apple.sharing.DeviceDiscovery`, `com.apple.sharing.Services`, `com.apple.sharing.Session`, `platform-application`

</details>

## launchd jobs

- `com.apple.diagnosticextensionsd` (agent): `/System/Library/LaunchAgents/com.apple.diagnosticextensionsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [diagnosticextensionsd(8)](https://keith.github.io/xcode-man-pages/diagnosticextensionsd.8.html) (keith.github.io, 2023-01-09): Online copy of Apple's man page, for citing or reading away from a Mac.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss diagnosticextensionsd

Seen it use too much CPU, or know what is missing here? [Open an issue about diagnosticextensionsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnosticextensionsd%3A%20&process=diagnosticextensionsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnosticextensionsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diagnosticextensionsd.md)
