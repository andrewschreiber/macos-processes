---
name: "stickersd"
summary: "Manages your created and recently used stickers, serves apps that use Apple's Stickers API, and does background maintenance."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/Stickers.framework/Support/stickersd"
kind: agent
launchd_labels: ["com.apple.stickersd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# stickersd

Manages your created and recently used stickers, serves apps that use Apple's Stickers API, and does background maintenance.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Stickers in Messages, Live Stickers made from photos, Recently used stickers |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about stickersd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22stickersd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=stickersd%3A%20&process=stickersd) |

## What it does

This launchd agent runs as the logged-in user, not root, with Mach services for the sticker API, recent stickers, push messages and Spotlight. Apple's man page does not explain its StarmojiIndexerService or its entitlements for Apple's on-device model catalog and model inference.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.stickersd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Stickers.framework/Support/stickersd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.2 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably saved and recent stickers in Messages and other apps that use the Stickers API. (inferred)

## Why it gets busy

- Background maintenance tasks, which the man page mentions without saying what they are or when they run. (documented)
- Probably iCloud sync of stickers, given its CloudKit entitlements and push service. (inferred)
- Probably search indexing of stickers, given its Spotlight and indexer services. (inferred)

## What you can do

- If many stickers imported at once with the third-party tool StickerHack show up blank, set STICKERHACK\_NO\_RESTART=1, import again, then reopen Messages or restart stickersd. **Risk:** Low; Messages closes briefly. Advice from the tool's author, not Apple. ([reported](https://github.com/AdamEXu/StickerHack))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 25, among them private user data (1), protected system storage (1), kernel and hardware (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.corespotlight.daemon.stickers`, `com.apple.stickers.StarmojiIndexerService`, `com.apple.stickers.api`.
- **Network:** Probably Apple's iCloud and push servers, to sync stickers between devices, inferred from its CloudKit and push entitlements and push service. StickerHack's author also reports syncing across devices on the same account.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`

**Other:** `com.apple.application-identifier`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.assertion`, `com.apple.modelmanager.inference`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`

</details>

## Files

- `~/Library/Stickers/stickers.stickerdb`: Sticker database, found by one user on macOS 15.1.1. ([source](https://github.com/AdamEXu/StickerHack/issues/2))
- `~/Library/Group Containers/com.apple.stickersd.group/Stickers/stickers.stickerdb`: Sticker database path StickerHack expects, tested by its author on macOS 15.7.6. Why the paths differ is not known. ([source](https://github.com/AdamEXu/StickerHack/issues/2))

## launchd jobs

- `com.apple.stickersd` (agent): `/System/Library/LaunchAgents/com.apple.stickersd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Stickers broken on iOS 18 / iPhone…](https://developer.apple.com/forums/thread/764980) (Apple Developer Forums, 2024-09): iPhone case with stickersd logs of a corrupt sticker database. One user fixed it by restoring a backup onto final iOS 18.0.
2. [AdamEXu/StickerHack](https://github.com/AdamEXu/StickerHack) (GitHub): Third-party sticker import tool. It restarts stickersd after each import. The author calls it not the most reliable.
3. [Two bugs on macOS 15.1.1 · Issue \#2 · AdamEXu/StickerHack](https://github.com/AdamEXu/StickerHack/issues/2) (GitHub, 2026-09-28): One user on macOS 15.1.1 reports a different database location and missing columns; cause unclear.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss stickersd

Seen it use too much CPU, or know what is missing here? [Open an issue about stickersd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=stickersd%3A%20&process=stickersd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22stickersd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/stickersd.md)
