---
name: "avatarsd"
summary: "Probably stores the user's Memoji and syncs them through iCloud for apps such as Messages."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AvatarPersistence.framework/Support/avatarsd"
kind: agent
launchd_labels: ["com.apple.avatarsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# avatarsd

Probably stores the user's Memoji and syncs them through iCloud for apps such as Messages.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Memoji, Messages |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about avatarsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22avatarsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=avatarsd%3A%20&process=avatarsd) |

## What it does

It is a launchd agent that runs as the logged-in user. It sits in Apple's private AvatarPersistence framework and is signed as com.apple.animoji. Its entitlements cover an avatar store, CloudKit containers and Apple push notifications. That suggests it saves avatar records and syncs them, but no Apple description of the process was found.

**History.** A forum post from August 2021 places it on macOS 11 Big Sur, inside AvatarUI.framework under /System/iOSSupport. In macOS 27.3 it is in AvatarPersistence.framework.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.animoji"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AvatarPersistence.framework/Support/avatarsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Memoji sync with your other Apple devices and access to saved Memoji in apps. (inferred)

## Why it gets busy

- Probably syncing Memoji with iCloud, for example after a push notification reports a change. (inferred)
- One Big Sur user in 2021 said it kept restarting and blocked automatic sleep; the cause was not confirmed. ([reported](https://www.insanelymac.com/forum/topic/348486-process-avatarsd-preventing-automatic-sleep/))

## What you can do

- If it blocks automatic sleep, sign out of Messages and FaceTime as a test; one Big Sur user said this stopped the process until a reboot. **Risk:** You cannot use iMessage or FaceTime on this Mac while signed out. The effect was only temporary for the person who reported it. ([reported](https://www.insanelymac.com/forum/topic/348486-process-avatarsd-preventing-automatic-sleep/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 15, among them private user data (1), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.avatar.service`, `com.apple.avatar.service`, `com.apple.avatar.support`.
- **Network:** Probably Apple's iCloud (CloudKit) servers and the Apple Push Notification service, inferred from its entitlements; no source lists its hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.avatar.store`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.avatarsd` (agent): `/System/Library/LaunchAgents/com.apple.avatarsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Process 'avatarsd' preventing automatic sleep...](https://www.insanelymac.com/forum/topic/348486-process-avatarsd-preventing-automatic-sleep/) (InsanelyMac, 2021-08-06): One user's Hackintosh forum report of blocked sleep, with a crude workaround that repeatedly kills the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss avatarsd

Seen it use too much CPU, or know what is missing here? [Open an issue about avatarsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=avatarsd%3A%20&process=avatarsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22avatarsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/avatarsd.md)
