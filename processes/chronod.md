---
name: "chronod"
summary: "Refreshes widgets on the desktop and in Notification Center on a schedule."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/ChronoCore.framework/Support/chronod"
kind: agent
launchd_labels: ["com.apple.chronod"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# chronod

Refreshes widgets on the desktop and in Notification Center on a schedule.

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/chronod)

## Why it gets busy

- An app asks for widget updates very often. The Stats developer says each new value triggers one, and blames a chronod bug in macOS 26. ([github.com](https://github.com/exelban/stats/issues/2733), reported)
- A widget is stuck in a reload loop. On macOS 26.5.2, one user measured about 606 KB per second of disk writes with the CodexBar widget. ([github.com](https://github.com/steipete/CodexBar/issues/2369), reported)
- Scheduled widget reloads. Apple says they cost networking and processing, and WidgetKit limits them with a daily budget. ([developer.apple.com](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md), documented)
- Scheduled updates for widgets that you do not use. ([eclecticlight.co](https://eclecticlight.co/2025/07/21/what-does-runningboard-do-3-xpc-services-chronod-and-widget-timelines/), reported)

**Normal or not?** Activity should be short and spaced out: Apple says a frequently viewed widget typically gets 40 to 70 refreshes a day, roughly one every 15 to 60 minutes. Disk writes that continue for hours do not fit; users who reported them traced them to one app's widget.

## What you can do

- If you use Stats, update it and keep its "macOS widgets" option off. Recent versions default to off after user reports of heavy chronod disk writes. **Risk:** Stats desktop widgets show no data. ([github.com](https://github.com/exelban/stats/issues/2733), reported)
- If you use CodexBar, update to 0.46.0 or later. It sets a five-minute minimum on some widget refreshes. The reporter's chronod writes then fell to zero. **Risk:** Widget may refresh a little later around a usage reset. Result confirmed on one Mac. ([github.com](https://github.com/steipete/CodexBar/issues/2369), reported)
- Remove third-party widgets one at a time and watch chronod after each. Click the wallpaper, choose Edit Widgets, then use the widget's Remove button. **Risk:** You may need to set the widget up again. Its app may still request updates. ([support.apple.com](https://support.apple.com/108996), inferred)

## Is chronod a virus?

The genuine chronod is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.chronod"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ChronoCore.framework/Support/chronod`.

## Can I disable chronod?

- Widgets would probably stop updating and show old data. (inferred)

## What does chronod do?

chronod belongs to Apple's private ChronoCore framework, runs as an agent for the logged-in user, and has no man page. Its launchd job also registers services for Control Center and widget connections from apps.

**Starts.** Restarted under conditions.

**Connected with.** Desktop widgets, Notification Center widgets, Widgets from third-party apps.

**History.** Norton 360 began to flag its network connections in late 2023. In September 2025, the Stats developer reported a chronod bug in macOS 26; he said 26.1 seemed to fix it, but users still reported heavy disk writes on 26.2 and 26.3.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 17 MB |
| CPU time, idle desktop | 0.05 s in 30 minutes, 5.84 s in the first hour after startup |
| Wakeups, idle desktop | 46 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 143, among them private user data (4), protected system storage (4), kernel and hardware (3), Network and iCloud (27). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.aps.chrono.PushNotifications`, `com.apple.aps.chrono.PushNotifications.dev`, `com.apple.chrono.controlcenter`.
- **Network:** It has the entitlement for outgoing connections and registers push notification services. The Eclectic Light Company says Norton 360 flagged its connections as potentially malicious in late 2023. No source we found lists the servers it contacts.

<details><summary>All 143 entitlements</summary>

**Private user data**

- `com.apple.private.healthkit.authorization_events.subscriber`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.events.subscriber`
- `com.apple.private.tcc.icons_for_prompts`

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`
- `com.apple.private.security.storage.chronod`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware**

- `com.apple.private.iokit.batterydataprecise`
- `com.apple.private.skywalk.register-kernel-pipe`
- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `Outgoing Network Connections`
- `aps-connection-initiate`
- `com.apple.developer.networking.custom-protocol`
- `com.apple.networkd.allow_bootstrap_cellular_service_request`
- `com.apple.networkd.cellular_blocked.notify`
- `com.apple.networkd.configure_connection_pool`
- `com.apple.networkd.disable_opportunistic`
- `com.apple.networkd.fetch_details`
- `com.apple.networkd.join_connection_pool`
- `com.apple.networkd.modify_settings`
- `com.apple.networkd.override_satisfied`
- `com.apple.networkd.persistent_interface`
- `com.apple.networkd.set_account_identifier`
- `com.apple.networkd.set_persistent`
- `com.apple.networkd_privileged`
- `com.apple.networkrelay.companionNetworkDescription`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.sub-services`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.network.statistics`
- `com.apple.private.networkextension.configuration`
- `com.apple.security.network.client`
- `com.apple.security.network.server`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CompanionLink`
- `com.apple.DeviceAccess`
- `com.apple.DeviceAccess.private`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.appprotectiond.read.access`
- `com.apple.bluetooth.system`
- `com.apple.carousel.duet_background_action_service.state`
- `com.apple.carousel.nonmatchingsessions`
- `com.apple.chrono.event-service-publisher`
- `com.apple.chronod.replicator`
- `com.apple.coreduet.knowledge`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coremedia.decompressionsession`
- `com.apple.coremedia.mediaplaybackd.videoqueue`
- `com.apple.coremedia.videocodecd.decompressionsession`
- `com.apple.coremedia.videocodecd.decompressionsession.xpc`
- `com.apple.dasd.widgetBudgetReset`
- `com.apple.developer.accessory-data-provider`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.frontboard.launchapplications`
- `com.apple.intents.extension.discovery`
- `com.apple.linkd.registry`
- `com.apple.linkd.registry.waitforready`
- `com.apple.linkd.transcript.privileged`
- `com.apple.localizationswitcher`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.usage_oracle`
- `com.apple.mediaremote.remote-control-discovery`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.activitykit.activityAuthorizationListener`
- `com.apple.private.activitykit.activityAuthorizer`
- `com.apple.private.activitykit.remoteActivityAccessor`
- `com.apple.private.activitykit.unthrottledAPIRequester`
- `com.apple.private.appintents.connection`
- `com.apple.private.application-service-browse`
- `com.apple.private.attentionawareness`
- `com.apple.private.chrono-extension-host`
- `com.apple.private.coreaudio.initiatetemporarybackgroundplayback.allow`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corewifi`
- `com.apple.private.dnssd.prohibit-encrypted-dns`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.logging.admin`
- `com.apple.private.memorystatus`
- `com.apple.private.necp.policies`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.pluginkit.sandbox-override`
- `com.apple.private.process.suspend-resume.any`
- `com.apple.private.replicator.controller`
- `com.apple.private.replicator.dataProvider`
- `com.apple.private.replicator.stateCapturer`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.alertPresenter`
- `com.apple.private.sessionkit.listener`
- `com.apple.private.sessionkit.sessionFinisher`
- `com.apple.private.skywalk.observe-stats`
- `com.apple.private.skywalk.register-user-pipe`
- `com.apple.private.usernotifications.accessorynotifications.settings`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.proactive.infoSuggestion.xpc`
- `com.apple.rapport.people`
- `com.apple.runningboard.assertions.chronod`
- `com.apple.runningboard.assertions.siri`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.sessionkitd`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.mach-lookup.local-name`
- `com.apple.security.exception.mach-register.global-name`
- `com.apple.security.exception.mach-register.local-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.security.ts.ipc-posix-shm`
- `com.apple.security.ts.mach-task-name`
- `com.apple.security.ts.opengl-or-metal`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.render-images`
- `com.apple.security.ts.tmpdir`
- `com.apple.sessionservices`
- `com.apple.shortcuts.background-running`
- `com.apple.shortcuts.systemshortcutservice.running.allow`
- `com.apple.springboard.remote-alert`
- `com.apple.springboard.requestScene-daemon`
- `com.apple.symptom_diagnostics.report`
- `com.apple.symptoms.nw_activity.database`
- `com.apple.telephony.cupolicy-monitor-access`
- `com.apple.wifi.manager-access`
- `com.apple.wlan.authentication`
- `platform-application`
- `seatbelt-profiles`

</details>

## Files

- `chrono.sql`: Database with widget reload state, named in a user's report on macOS 26.5.2 without its folder. Its companion file is chrono.sql-wal. ([source](https://github.com/steipete/CodexBar/issues/2369))

## launchd jobs

- `com.apple.chronod` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.chronod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [\[macOS 26.5.2\] Sustained chronod disk writes while CodexBar widget reload state is active](https://github.com/steipete/CodexBar/issues/2369) (GitHub, 2026-07-21): Measured write rates, database row counts, the reload loop, and a fix the reporter confirmed.
2. [Widgets do not update or high disk writes](https://github.com/exelban/stats/issues/2733) (GitHub, 2025-09-30): Several users' reports of disk writes across macOS 26 versions, with the Stats developer's replies.
3. [What does RunningBoard do? 3 XPC services, chronod and widget timelines](https://eclecticlight.co/2025/07/21/what-does-runningboard-do-3-xpc-services-chronod-and-widget-timelines/) (The Eclectic Light Company, 2025-07-21): Follows one widget update through the log, from session start to the next scheduled run.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about chronod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=chronod%3A%20&process=chronod) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22chronod%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
