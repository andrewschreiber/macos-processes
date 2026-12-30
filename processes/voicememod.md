---
name: "voicememod"
summary: "Probably the background agent that syncs the Voice Memos recordings library through iCloud."
summary_basis: inferred
path: "/System/iOSSupport/System/Library/PrivateFrameworks/VoiceMemos.framework/Support/voicememod"
kind: agent
launchd_labels: ["com.apple.voicememod"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# voicememod

Probably the background agent that syncs the Voice Memos recordings library through iCloud.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Voice Memos, iCloud sync for Voice Memos |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about voicememod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22voicememod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=voicememod%3A%20&process=voicememod) |

## What it does

This launchd agent runs as the logged-in user from Apple's private VoiceMemos framework, has a Mach service named for a cloud datastore, and links Core Data. It also links Core Spotlight and App Intents, so it may have a part in search and Shortcuts; no Apple page describing it was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.voicememod"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/PrivateFrameworks/VoiceMemos.framework/Support/voicememod`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Recordings would probably stop syncing between this Mac and other devices on the same Apple Account. (inferred)

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> See All (next to Saved to iCloud) \> Voice Memos controls iCloud sync. No source says whether the process still runs when it is off.

## Why it gets busy

- Probably when iCloud sends this Mac recordings added, changed or deleted on another device. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 26, among them private user data (2), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.voicememod`, `com.apple.voicememod.datastore.Cloud`, `com.apple.voicememod.xpc`.
- **Network:** Its entitlements and frameworks point to iCloud (CloudKit) and the Apple Push Notification service, probably to sync recordings and learn of changes. No source lists its actual connections.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-development-container-identifiers`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.cloudkit.tccmanager`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.coreaudio.allow-amr-decode`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.corespotlight.internal`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.VoiceMemos.shared/Recordings/`: Recordings on macOS 26, as reported by a third party; use by this process is inferred. ([source](https://christopher.aparicio.eu/en/blog/backup-apple-voice-memos/))
- `~/Library/Group Containers/group.com.apple.VoiceMemos.shared/Recordings/CloudRecordings.db`: SQLite library database, as reported by a third party; use by this process is inferred. ([source](https://christopher.aparicio.eu/en/blog/backup-apple-voice-memos/))

## launchd jobs

- `com.apple.voicememod` (agent): `/System/Library/LaunchAgents/com.apple.voicememod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss voicememod

Seen it use too much CPU, or know what is missing here? [Open an issue about voicememod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=voicememod%3A%20&process=voicememod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22voicememod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/voicememod.md)
