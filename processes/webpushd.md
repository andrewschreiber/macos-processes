---
name: "webpushd"
summary: "Registers websites with Apple's push service for Safari, receives their push messages, and wakes the right app to process them."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/webpushd"
kind: agent
launchd_labels: ["com.apple.webkit.webpushd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# webpushd

Registers websites with Apple's push service for Safari, receives their push messages, and wakes the right app to process them.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Safari website notifications, Web apps added to the Dock from Safari, System Settings \> Notifications, Safari \> Settings \> Websites \> Notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about webpushd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22webpushd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=webpushd%3A%20&process=webpushd) |

## What it does

Part of WebKit, it runs as a launch agent for the logged-in user.

**History.** Introduced in macOS Ventura (13), with Safari 16.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.webpushd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/webpushd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Website push messages probably do not reach Safari, because webpushd receives them first. ([inferred](https://webkit.org/?p=12945))
- Websites probably cannot create new push subscriptions in Safari. ([inferred](https://webkit.org/?p=12945))

**Supported way to turn it off.** Safari \> Settings \> Websites \> Notifications: set listed websites to Deny, and deselect "Allow websites to ask for permission to send notifications". This does not control the process itself.

## Why it gets busy

- A subscribed website sends a push message. ([documented](https://webkit.org/?p=12945))
- A web page in Safari asks for a push subscription. ([documented](https://webkit.org/?p=12945))

**Normal or not?** By Apple's design, webpushd works even while Safari is closed.

## What you can do

- To stop one website, open System Settings \> Notifications, click it under Application Notifications, then turn off Allow Notifications. **Risk:** No more notifications from that website, which stays listed until you deny it in Safari settings. ([documented](https://support.apple.com/guide/safari/sfri40734))
- If one website's notifications stopped, visit it in Safari and subscribe again. Apple revokes subscriptions when pushes repeatedly show no notification. **Risk:** Can be revoked again until the website shows a notification for every push. ([documented](https://developer.apple.com/videos/play/wwdc2022/10098/))

## What it can reach

- **Entitlements:** 10, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.webkit.webpushd.incoming-push`, `com.apple.webkit.webpushd.service`.
- **Network:** Uses the Apple Push Notification service. Websites send messages to push endpoints on subdomains of push.apple.com, not directly to the Mac.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.developer.hardened-process`, `com.apple.private.launchservices.entitledtoaccessothersessions`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.hardened-process.checked-allocations.no-tagged-receive`, `com.apple.security.hardened-process.checked-allocations.soft-mode`, `com.apple.security.hardened-process.containment.ipc`, `com.apple.sqlite.defensive`, `com.apple.usernotification.notificationschedulerproxy`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.webkit.webpushd/`: App group container that holds PushDatabase.db, the push database. The group name is from WebKit source code. The full path is inferred from the usual location of group containers. ([source](https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebKit/webpushd/WebPushDaemonMain.mm))
- `~/Library/WebKit/WebPush/PushDatabase.db`: Older location. On a Mac, webpushd moves the database to the group container if no newer one exists there. ([source](https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebKit/webpushd/WebPushDaemonMain.mm))

## launchd jobs

- `com.apple.webkit.webpushd` (agent): `/System/Library/LaunchAgents/com.apple.webkit.webpushd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iOS web app: a question's notification doesn't always arrive](https://github.com/T0mSIlver/starbridge/issues/1363) (github.com, 2026-10-12): Log lines and a fix for a web app whose Safari subscriptions were removed after three silent pushes.
2. [STP webpushd should not reuse system webpushd launchd label](https://bugs.webkit.org/show_bug.cgi?id=307710) (bugs.webkit.org, 2026-02-12): How the Safari Technology Preview copy of webpushd could break Web Push in system Safari. Marked fixed.
3. [Crash in WebPushD::Connection::connectionReceivedEvent() from XPC reestablishment after webpushd interruption](https://bugs.webkit.org/show_bug.cgi?id=316362) (bugs.webkit.org, 2026-06-04): The crash signature seen after webpushd is interrupted, and the WebKit commit that fixed it.
4. [Meet Web Push](https://webkit.org/?p=12945) (webkit.org, 2022-06-07): The WebKit team's announcement, with rules websites must follow to keep a subscription.
5. [Improve webpushd sandbox](https://bugs.webkit.org/show_bug.cgi?id=240110) (bugs.webkit.org, 2022-05-04): Operations the Mac sandbox should allow, useful to defenders who judge its behavior.

## Not known yet

- Result of removing it

## Discuss webpushd

Seen it use too much CPU, or know what is missing here? [Open an issue about webpushd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=webpushd%3A%20&process=webpushd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22webpushd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/webpushd.md)
