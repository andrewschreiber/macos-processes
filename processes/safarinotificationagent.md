---
name: "SafariNotificationAgent"
summary: "Delivers websites' Safari Push Notifications, records when you allow or remove them, and verifies the sites' push packages."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/SafariNotificationAgent"
kind: agent
launchd_labels: ["com.apple.SafariNotificationAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafariNotificationAgent

Delivers websites' Safari Push Notifications, records when you allow or remove them, and verifies the sites' push packages.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Safari website notifications, Safari \> Settings \> Websites \> Notifications, System Settings \> Notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about SafariNotificationAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariNotificationAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariNotificationAgent%3A%20&process=SafariNotificationAgent) |

## What it does

This launch agent runs as the logged-in user; its man page says it has no configuration options and users should not run it manually. Safari Push Notifications can arrive even when Safari is not open.

**History.** Apple's guide says Safari Push Notifications work in OS X 10.9 and later. The agent is at /usr/libexec in an OS X 10.11.6 crash log and at /System/Cryptexes/App/usr/libexec in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariNotificationAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/SafariNotificationAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Safari Push Notifications would probably not be delivered. (inferred)
- Allowing or removing a website's notifications would probably fail. (inferred)

**Supported way to turn it off.** Safari \> Settings \> Websites \> Notifications: deselect "Allow websites to ask for permission to send notifications" to stop new requests. Turn off already allowed websites in System Settings \> Notifications.

## What you can do

- To stop one website's alerts, open System Settings \> Notifications, click it under Application Notifications, then turn off Allow Notifications. **Risk:** No more alerts from that website. ([documented](https://support.apple.com/guide/safari/sfri40734))
- To stop permission requests, deselect "Allow websites to ask for permission to send notifications" in Safari \> Settings \> Websites \> Notifications. **Risk:** New websites cannot ask, including ones you may want. ([documented](https://support.apple.com/guide/safari/sfri40734))

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.SafariNotificationAgent`.
- **Network:** Notifications arrive through the Apple Push Notification service. The Mac also contacts the website's push server to download the push package, register or remove the device, and report errors. Apple's guide does not say which process makes each connection.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Other:** `com.apple.private.notificationcenter-webcenter`, `com.apple.private.safari.can-use-launch-agent`

</details>

## launchd jobs

- `com.apple.SafariNotificationAgent` (agent): `/System/Library/LaunchAgents/com.apple.SafariNotificationAgent.plist`

## Security history

- [CVE-2014-4417](https://support.apple.com/kb/HT6535), fixed in OS X Yosemite 10.10: Opting in to push notifications from a maliciously crafted website may cause future Safari Push Notifications to be missed.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Configuring Safari Push Notifications](https://developer.apple.com/library/archive/documentation/NetworkingInternet/Conceptual/NotificationProgrammingGuideForWebsites/PushNotifications/PushNotifications.html) (developer.apple.com): Explains push packages, signatures, server requests and error messages for developers.
2. [Getting crash while integration safari push notification using APNS](https://developer.apple.com/forums/thread/101936) (developer.apple.com, 2018-05): Full OS X 10.11.6 crash log of the agent, in its verification queue. No replies.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss SafariNotificationAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SafariNotificationAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariNotificationAgent%3A%20&process=SafariNotificationAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariNotificationAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/safarinotificationagent.md)
