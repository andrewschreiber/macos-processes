---
name: "FaceTimeNotificationViewBridgeService"
summary: "Probably supplies the FaceTime and phone call notification views shown through Notification Center."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FaceTimeNotificationViewBridge.framework/Versions/A/XPCServices/FaceTimeNotificationViewBridgeService.xpc/Contents/MacOS/FaceTimeNotificationViewBridgeService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FaceTimeNotificationViewBridgeService

Probably supplies the FaceTime and phone call notification views shown through Notification Center.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | FaceTime, Notification Center, Phone calls on Mac |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about FaceTimeNotificationViewBridgeService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FaceTimeNotificationViewBridgeService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FaceTimeNotificationViewBridgeService%3A%20&process=FaceTimeNotificationViewBridgeService) |

## What it does

This sandboxed XPC service in Apple's private FaceTimeNotificationViewBridge framework has no launchd job and links NotificationCenterUI and ViewBridge, which suggests its views are displayed inside another process. Its entitlements name callservicesd, callintelligenced and the recent contacts store; no public Apple description was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.facetime.NotificationViewBridgeService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FaceTimeNotificationViewBridge.framework/Versions/A/XPCServices/FaceTimeNotificationViewBridgeService.xpc/Contents/MacOS/FaceTimeNotificationViewBridgeService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- FaceTime and phone call notifications would probably not appear or display correctly. (inferred)

**Supported way to turn it off.** System Settings \> Notifications \> FaceTime \> Allow notifications turns off FaceTime notifications. Whether this also keeps the process from starting is not confirmed.

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, microphone.
- **Entitlements:** 12, among them private user data (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its sandbox entitlements allow outgoing connections, but what it connects to is not documented.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.callintelligenced`, `com.apple.facetime.notification-host-entitlemet`, `com.apple.private.applemediaservices`, `com.apple.private.corerecents`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.notificationcenter.snippet`, `com.apple.private.notificationcenterui.nchostable`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.telephonyutilities.callservicesd`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss FaceTimeNotificationViewBridgeService

Seen it use too much CPU, or know what is missing here? [Open an issue about FaceTimeNotificationViewBridgeService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FaceTimeNotificationViewBridgeService%3A%20&process=FaceTimeNotificationViewBridgeService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FaceTimeNotificationViewBridgeService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/facetimenotificationviewbridgeservice.md)
