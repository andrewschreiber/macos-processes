---
name: "wallpaperexportd"
summary: "Probably saves exported wallpaper copies for macOS and reads their metadata on request. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/wallpaperexportd"
kind: daemon
launchd_labels: ["com.apple.wallpaper.export"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# wallpaperexportd

Probably saves exported wallpaper copies for macOS and reads their metadata on request. Apple does not document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Wallpaper |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about wallpaperexportd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wallpaperexportd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wallpaperexportd%3A%20&process=wallpaperexportd) |

## What it does

This root launchd daemon offers the Mach service com.apple.wallpaper.export, to which WallpaperAgent connects in a user's 2024 log. Its private entitlements refer to CacheDelete and storagekitd status changes, so it probably also handles cache cleanup and storage events; no source found says where exported files go.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wallpaperexportd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/wallpaperexportd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.wallpaper.export`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.CacheDelete`, `com.apple.private.storagekitd.statuschange`

</details>

## launchd jobs

- `com.apple.wallpaper.export` (daemon): `/System/Library/LaunchDaemons/com.apple.wallpaper.export.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What is "wallpaperexportd" process on my …](https://web.archive.org/web/20261118133528/https://discussions.apple.com/thread/255684361) (discussions.apple.com, archived copy): A Sonoma 14.5 iMac user asks about it. Search excerpt says Apple support called it legitimate; page not opened.
2. [Wallpaper flicker](https://pastebin.com/F9WX6idN) (pastebin.com, 2024-07-31): Raw system log of the daemon receiving and finishing a metadata request during a wallpaper flicker.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss wallpaperexportd

Seen it use too much CPU, or know what is missing here? [Open an issue about wallpaperexportd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wallpaperexportd%3A%20&process=wallpaperexportd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wallpaperexportd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wallpaperexportd.md)
