---
name: "liveactivitiesd"
summary: "Starts Live Activities, live status displays for things like timers and music, and handles push messages that apps' servers send for them."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/SessionCore.framework/Support/liveactivitiesd"
kind: agent
launchd_labels: ["com.apple.liveactivitiesd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# liveactivitiesd

Starts Live Activities, live status displays for things like timers and music, and handles push messages that apps' servers send for them.

macOS 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/liveactivitiesd)

## Why it gets busy

- Probably frequent Live Activity updates from apps or their servers. Apple limits these pushes with an hourly budget and may throttle apps that exceed it. ([developer.apple.com](https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications.md), inferred)

## What you can do

- To stop activities from one Mac app on macOS 27.3 or later, turn the app off in System Settings \> Menu Bar, under Live Activities. **Risk:** No live status from that app in the menu bar. ([support.apple.com](https://support.apple.com/en-us/120684), documented)
- To stop all iPhone activities on the Mac, turn off System Settings \> Notifications \> Allow notifications from iPhone \> Allow Live Activities from iPhone. **Risk:** No Live Activities from iPhone apps, though incoming call activities can still appear if the Mac is set up for iPhone calls. ([support.apple.com](https://support.apple.com/en-us/120684), documented)
- For developers: if a pushed activity does not appear, check liveactivitiesd, apsd and chronod messages in Console. **Risk:** None; reading logs changes nothing. ([developer.apple.com](https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications.md), documented)
- For developers: if the log says "Received start without an alert configuration", add the alert Apple requires to the start payload. **Risk:** A visible alert each time an activity starts by push. ([github.com](https://github.com/nuphos/nuphos/issues/5502), reported)

## Is liveactivitiesd a virus?

The genuine liveactivitiesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.liveactivitiesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SessionCore.framework/Support/liveactivitiesd`.

## Can I disable liveactivitiesd?

- In iOS simulators with the daemon disabled, ActivityKit calls failed with "Remote target does not exist", and one developer's app crashed. ([github.com](https://github.com/laeijebor/commando/pull/117), reported)
- On a Mac, Live Activities would probably stop appearing or updating. (inferred)

**Supported way to turn it off.** iPhone activities: System Settings \> Notifications \> Allow notifications from iPhone \> Allow Live Activities from iPhone. Mac apps, macOS 27.3 or later: System Settings \> Menu Bar \> Live Activities, per app.

## What does liveactivitiesd do?

In iOS logs posted by developers, it asks the system to open the app when an activity reaches its scheduled end. On the Mac it is a per-user launchd agent that is kept alive, so it is expected to run even when no activity is visible.

**Starts.** Restarted under conditions.

**Connected with.** Live Activities in the menu bar, Live Activities in the Dynamic Island on Mac laptops that have one, Live Activities from iPhone, iPhone Mirroring.

**History.** No source found says when it first appeared on the Mac. macOS 26 added Live Activities from iPhone, and macOS 27.3 added menu bar ones from Mac apps, including on Macs without a Dynamic Island.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 41, among them protected system storage (1), kernel and hardware (2), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.sessioncore.PushNotifications`, `com.apple.aps.sessioncore.PushNotifications.dev`, `com.apple.private.alloy.sessionkit-idswake`, `com.apple.sessionservices`.
- **Network:** Pushes arrive through Apple Push Notification service (APNs), for which its launchd job registers Mach services. Its entitlements also allow messaging through IDS, Apple's identity and device messaging service, probably to work with the user's other devices.

<details><summary>All 41 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.sessionkitd`

**Kernel and hardware**

- `com.apple.private.iokit.batterydataprecise`
- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.sub-services`

**Other**

- `application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.carousel.nonmatchingsessions`
- `com.apple.coreduetd.context`
- `com.apple.frontboard.launchapplications`
- `com.apple.liveactivitiesd.replicatorParticipant`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.mobile.keybagd.lock_status`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.donotdisturb.behavior.resolution.client-identifiers`
- `com.apple.private.replicator.dataProvider`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.sessionkitd`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.ipc-posix-sem`
- `com.apple.security.ts.mach-task-name`
- `com.apple.security.ts.springboard-services`
- `com.apple.security.ts.tmpdir`
- `com.apple.symptom_diagnostics.report`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.liveactivitiesd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.liveactivitiesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [fix(sims): keep liveactivitiesd running on slim simulators](https://github.com/laeijebor/commando/pull/117) (GitHub, 2026-10-20): Before and after tests of disabling the daemon in iOS simulators, with crash details and memory cost.
2. [iOS: push-to-start Live Activities are dropped because the start push has no alert](https://github.com/nuphos/nuphos/issues/5502) (GitHub, 2026-11-30): Traces a log message on iOS 27.3 to a missing alert in the push payload.
3. [Starting and updating Live Activities with ActivityKit push notifications](https://developer.apple.com/documentation/activitykit/starting-and-updating-live-activities-with-activitykit-push-notifications.md) (Apple Developer): Apple's reference for push payloads, update budgets and process logs to check.
4. [App launched in the background by liveactivitiesd when a Live Activity reaches its scheduled end](https://developer.apple.com/forums/thread/856831) (Apple Developer Forums): iOS 26.6 logs of the daemon asking to open an app when its activity ends.
5. [Live Activities render blank after a TestFlight update; chronod reports zero widget extensions until reboot](https://developer.apple.com/forums/thread/852064) (Apple Developer Forums, 2026-10): iOS logs where an activity starts normally but the display stays blank.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about liveactivitiesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=liveactivitiesd%3A%20&process=liveactivitiesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22liveactivitiesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
