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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apple Pay, FairPlay protected media |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs only, not VMs: it starts for the driver CoreKDLDriver, which our VMs did not have (Mac: macOS 27) |
| Discuss | [GitHub issues about corekdld](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corekdld%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corekdld%3A%20&process=corekdld) |

## What it does

launchd runs this daemon of Apple's private CoreKDL framework as root; its entitlements name a MobileAsset type called KextDenyList, so it probably reads a list of denied kernel extensions that Apple delivers as a system asset. The Asahi Linux project also reads KDL as "kext deny list", but Apple does not publish how the list is used for Apple Pay or FairPlay.

**History.** The man page is dated February 12, 2019. No source found says which macOS version first included the daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corekdld"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreKDL.framework/Support/corekdld`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple Pay and playback of FairPlay protected media may be affected, but no source describes the exact failure. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.MobileAsset.KextDenyList`, `com.apple.private.CoreKDL.allow`, `com.apple.private.assets.accessible-asset-types`

</details>

## launchd jobs

- `com.apple.corekdld` (daemon): `/System/Library/LaunchDaemons/com.apple.corekdld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss corekdld

Seen it use too much CPU, or know what is missing here? [Open an issue about corekdld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corekdld%3A%20&process=corekdld) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corekdld%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/corekdld.md)
