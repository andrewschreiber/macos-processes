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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/aospushrelay)

## Is AOSPushRelay a virus?

The genuine AOSPushRelay is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AOSPushRelay"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AOSKit.framework/Helpers/AOSPushRelay.app/Contents/MacOS/AOSPushRelay`.

## What does AOSPushRelay do?

This helper app in Apple's private AOSKit framework is run by a launchd agent as the logged-in user and registers Mach services for push, including separate "dev" and "demo" ones, and for a notifier. Its entitlements cover access to accounts and starting an Apple push connection; some user-made lists of launchd jobs label it part of Find My Mac, without evidence.

**Starts.** On demand.

**History.** A user-made list posted in June 2019 already includes com.apple.AOSPushRelay.plist; no source found says when it first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 4, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AOSPushRelay`, `com.apple.AOSPushRelay.notifier`, `com.apple.AOSPushRelay.push`, `com.apple.AOSPushRelay.push.demo`, `com.apple.AOSPushRelay.push.dev`.
- **Network:** Probably uses the Apple Push Notification service, inferred from its ApplePushService framework and push connection entitlement; no source describes its actual traffic.

<details><summary>All 4 entitlements</summary>

**Network and iCloud**

- `com.apple.private.aps-connection-initiate`

**Other**

- `com.apple.authkit.client.private`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.iaaccounts`

</details>

## launchd jobs

- `com.apple.AOSPushRelay` (agent): `/System/Library/LaunchAgents/com.apple.AOSPushRelay.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AOSPushRelay](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AOSPushRelay%3A%20&process=AOSPushRelay) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AOSPushRelay%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
