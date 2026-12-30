---
name: "AOSPushRelay"
summary: "Probably relays Apple push notifications for Apple Account or iCloud features to other parts of macOS; Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AOSKit.framework/Helpers/AOSPushRelay.app/Contents/MacOS/AOSPushRelay"
kind: agent
launchd_labels: ["com.apple.AOSPushRelay"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AOSPushRelay

Probably relays Apple push notifications for Apple Account or iCloud features to other parts of macOS; Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AOSPushRelay](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AOSPushRelay%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AOSPushRelay%3A%20&process=AOSPushRelay) |

## What it does

This helper app in Apple's private AOSKit framework is run by a launchd agent as the logged-in user and registers Mach services for push, including separate "dev" and "demo" ones, and for a notifier. Its entitlements cover access to accounts and starting an Apple push connection; some user-made lists of launchd jobs label it part of Find My Mac, without evidence.

**History.** A user-made list posted in June 2019 already includes com.apple.AOSPushRelay.plist; no source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AOSPushRelay"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AOSKit.framework/Helpers/AOSPushRelay.app/Contents/MacOS/AOSPushRelay`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 4, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AOSPushRelay`, `com.apple.AOSPushRelay.notifier`, `com.apple.AOSPushRelay.push`, `com.apple.AOSPushRelay.push.demo`, `com.apple.AOSPushRelay.push.dev`.
- **Network:** Probably uses the Apple Push Notification service, inferred from its ApplePushService framework and push connection entitlement; no source describes its actual traffic.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.authkit.client.private`, `com.apple.private.accounts.allaccounts`, `com.apple.private.iaaccounts`

</details>

## launchd jobs

- `com.apple.AOSPushRelay` (agent): `/System/Library/LaunchAgents/com.apple.AOSPushRelay.plist`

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
- Its files on disk

## Discuss AOSPushRelay

Seen it use too much CPU, or know what is missing here? [Open an issue about AOSPushRelay](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AOSPushRelay%3A%20&process=AOSPushRelay) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AOSPushRelay%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aospushrelay.md)
