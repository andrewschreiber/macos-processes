---
name: "UARPUpdaterServiceLegacyAudio"
summary: "Probably handles firmware updates for some Apple audio accessories, such as AirPods, through the UARP accessory update system."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceLegacyAudio.xpc/Contents/MacOS/UARPUpdaterServiceLegacyAudio"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UARPUpdaterServiceLegacyAudio

Probably handles firmware updates for some Apple audio accessories, such as AirPods, through the UARP accessory update system.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_accessoryupdater |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | AirPods firmware updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UARPUpdaterServiceLegacyAudio](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceLegacyAudio%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceLegacyAudio%3A%20&process=UARPUpdaterServiceLegacyAudio) |

## What it does

This XPC service in Apple's private MobileAccessoryUpdater framework runs on request, has no launchd job, and links CoreUARP, UARPUpdaterService and MobileAssetUpdater; its entitlements cover showing all external accessories, reading certain system assets and talking to CoreSpeech. Apple does not document it, and we found no source that says which audio devices "legacy" covers.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UARPUpdaterServiceLegacyAudio"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceLegacyAudio.xpc/Contents/MacOS/UARPUpdaterServiceLegacyAudio`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.9 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Firmware updates from this Mac to some Apple audio accessories would probably stop, though Apple says a nearby iPhone or iPad can also update AirPods. ([inferred](https://support.apple.com/106340))

## Why it gets busy

- Probably when a supported audio accessory connects or has a firmware update to receive. No source we opened measures its resource use. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 7, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.CommCenter.fine-grained`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.corespeech.xpc`, `com.apple.private.externalaccessory.showallaccessories`, `com.apple.private.xpc.launchd.per-user-lookup`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [airpods-fw: macOS CLI to inspect AirPods firmware and request Apple's accessory-update scan](https://github.com/mooons/airpods-fw) (GitHub, 2026): Shows which processes to watch in the unified log during an AirPods firmware check, with clear limits.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss UARPUpdaterServiceLegacyAudio

Seen it use too much CPU, or know what is missing here? [Open an issue about UARPUpdaterServiceLegacyAudio](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceLegacyAudio%3A%20&process=UARPUpdaterServiceLegacyAudio) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceLegacyAudio%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uarpupdaterservicelegacyaudio.md)
