---
name: "PreloginSystemBannerRenderer"
summary: "Probably draws system banners in the menu bar area before login. Apple does not document it."
summary_basis: inferred
path: "/System/Library/CoreServices/PreloginSystemBannerRenderer.app/Contents/MacOS/PreloginSystemBannerRenderer"
kind: agent
launchd_labels: ["com.apple.controlcenter.PreloginSystemBannerRenderer"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PreloginSystemBannerRenderer

Probably draws system banners in the menu bar area before login. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about PreloginSystemBannerRenderer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PreloginSystemBannerRenderer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PreloginSystemBannerRenderer%3A%20&process=PreloginSystemBannerRenderer) |

## What it does

It is a launchd agent with a Control Center identifier. launchd starts it at load, keeps it alive, and registers the Mach service com.apple.PreloginSystemBannerService for it. Its only listed entitlement is a private one for menu bar system banners. It links the SystemBanner, SystemBannerUI and MenuBarClient frameworks, but no source found says which banners it shows.

**History.** A GitHub user's notes on macOS 27 beta 5 (26A5406e) list PreloginSystemBannerService under MenuBarAgent. In macOS 27.3 (26C62), the launchd job of this separate process registers the service.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.controlcenter.PreloginSystemBannerRenderer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PreloginSystemBannerRenderer.app/Contents/MacOS/PreloginSystemBannerRenderer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 6.6 to 6.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Pre-login system banners would probably not appear; no source found says which ones. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.PreloginSystemBannerService`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.menubar.system-banners`

</details>

## launchd jobs

- `com.apple.controlcenter.PreloginSystemBannerRenderer` (agent), session: LoginWindow: `/System/Library/LaunchAgents/com.apple.controlcenter.PreloginSystemBannerRenderer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss PreloginSystemBannerRenderer

Seen it use too much CPU, or know what is missing here? [Open an issue about PreloginSystemBannerRenderer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PreloginSystemBannerRenderer%3A%20&process=PreloginSystemBannerRenderer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PreloginSystemBannerRenderer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/preloginsystembannerrenderer.md)
