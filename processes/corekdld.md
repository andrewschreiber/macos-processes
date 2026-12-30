---
name: "corekdld"
summary: "Supports Apple Pay and FairPlay, Apple's media copy protection. Apple's manual says it is not meant to be started by hand."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreKDL.framework/Support/corekdld"
kind: daemon
launchd_labels: ["com.apple.corekdld"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: bare-metal-only
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corekdld

Supports Apple Pay and FairPlay, Apple's media copy protection. Apple's manual says it is not meant to be started by hand.

macOS 13 to 27 · Macs only, not VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/corekdld)

## Is corekdld a virus?

The genuine corekdld is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.corekdld"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreKDL.framework/Support/corekdld`.

## Can I disable corekdld?

- Apple Pay and playback of FairPlay protected media may be affected, but no source describes the exact failure. (inferred)

## What does corekdld do?

launchd runs this daemon of Apple's private CoreKDL framework as root; its entitlements name a MobileAsset type called KextDenyList, so it probably reads a list of denied kernel extensions that Apple delivers as a system asset. The Asahi Linux project also reads KDL as "kext deny list", but Apple does not publish how the list is used for Apple Pay or FairPlay.

**Starts.** On demand.

**Connected with.** Apple Pay, FairPlay protected media.

**History.** The man page is dated February 12, 2019. No source found says which macOS version first included the daemon.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs only, not VMs: it starts for the driver CoreKDLDriver, which our VMs did not have (Mac: macOS 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.MobileAsset.KextDenyList`
- `com.apple.private.CoreKDL.allow`
- `com.apple.private.assets.accessible-asset-types`

</details>

## launchd jobs

- `com.apple.corekdld` (daemon): `/System/Library/LaunchDaemons/com.apple.corekdld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about corekdld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corekdld%3A%20&process=corekdld) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corekdld%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
