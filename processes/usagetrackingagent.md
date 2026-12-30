---
name: "UsageTrackingAgent"
summary: "Monitors and reports Screen Time limits, according to its man page."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/UsageTracking.framework/Versions/A/UsageTrackingAgent"
kind: agent
launchd_labels: ["com.apple.UsageTrackingAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UsageTrackingAgent

Monitors and reports Screen Time limits, according to its man page.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Time, App & Website Activity, App limits |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UsageTrackingAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UsageTrackingAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UsageTrackingAgent%3A%20&process=UsageTrackingAgent) |

## What it does

This per-user launchd agent sits inside Apple's private UsageTracking framework, links DeviceActivity and ManagedSettings, and has entitlements that also cover Biome, so it probably reads local activity records. ScreenTimeAgent is a separate process, and many reports of high CPU use concern that one.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UsageTrackingAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UsageTracking.framework/Versions/A/UsageTrackingAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 3 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Screen Time limits would probably not be monitored or reported correctly. (inferred)
- Apps using DeviceActivity may miss usage threshold events, as a developer reported on iOS 17.4 and later when the agent was killed for memory use; not confirmed on macOS. ([reported](https://developer.apple.com/forums/thread/756959))

**Supported way to turn it off.** System Settings \> Screen Time \> Manage Screen Time \> App & Website Activity (off)

## What you can do

- If you do not use Screen Time, turn off App & Website Activity in System Settings \> Screen Time \> Manage Screen Time. **Risk:** Expect to lose usage reports and limits that depend on tracking. Apple does not say whether this stops the process. ([documented](https://support.apple.com/guide/mac-help/turn-off-screen-time-mchl7a0a2743/mac))

## What it can reach

- **Entitlements:** 31, among them protected system storage (2), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** `com.apple.UsageTrackingAgent`, `com.apple.UsageTrackingAgent.private`, `com.apple.aps.UsageTrackingAgent`, `com.apple.private.alloy.usagetracking-idswake`.
- **Network:** Probably connects to iCloud (CloudKit), Apple's push notification service and Apple's device messaging service (IDS) to exchange usage data between a user's devices, judging by its entitlements and Mach services.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.critical`, `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud:** `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-extended-share-access`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.remoteurlconnection`

**Other:** `com.apple.application-identifier`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.hardened-process`, `com.apple.private.accounts.allaccounts`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.dprivacyd.allow`, `com.apple.private.familycircle`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Files

- `~/Library/Containers/com.apple.UsageTrackingAgent`: The agent's sandbox container, listed by one guide on a Mac running Sequoia without describing its contents. ([source](https://everywherefast.com/blog/screen-time-database-location-mac))

## launchd jobs

- `com.apple.UsageTrackingAgent` (agent): `/System/Library/LaunchAgents/com.apple.UsageTrackingAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Usage time tracking is being killed by jetsam](https://developer.apple.com/forums/thread/756959) (Apple Developer Forums, 2024-06): iOS logs show the agent killed for memory use; an Apple engineer says the issue is known, with no recommended workaround.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem

## Discuss UsageTrackingAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about UsageTrackingAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UsageTrackingAgent%3A%20&process=UsageTrackingAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UsageTrackingAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usagetrackingagent.md)
