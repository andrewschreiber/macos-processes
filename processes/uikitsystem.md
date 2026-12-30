---
name: "UIKitSystem"
summary: "Background app that bridges iOS services to macOS for Mac Catalyst apps and iPhone or iPad apps."
summary_basis: reported
path: "/System/Library/CoreServices/UIKitSystem.app/Contents/MacOS/UIKitSystem"
kind: agent
launchd_labels: ["com.apple.uikitsystemapp"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UIKitSystem

Background app that bridges iOS services to macOS for Mac Catalyst apps and iPhone or iPad apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Mac Catalyst apps, iPhone and iPad apps on Macs with Apple silicon |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UIKitSystem](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UIKitSystem%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UIKitSystem%3A%20&process=UIKitSystem) |

## What it does

The Eclectic Light Company reports that Catalyst apps also depend on RunningBoard, FrontBoard, FuseBoard and BaseBoard. Its launchd agent runs as the logged-in user and registers Mach services named for hosted keyboard management, a status bar server and FrontBoard system app services, while its entitlements include launching apps, ending them and reading process state.

**History.** First appeared in macOS Mojave (10.14), according to The Eclectic Light Company.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UIKitSystemApp"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UIKitSystem.app/Contents/MacOS/UIKitSystem`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.61 s in the first hour after startup |
| Wakeups, idle desktop | 107 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Mac Catalyst apps, reported to depend on it, would probably fail to open or work correctly. ([inferred](https://eclecticlight.co/2025/07/15/what-does-runningboard-do-2-managed-apps/))

## Why it gets busy

- A Catalyst app opens, which was seen to start the process on demand in macOS Catalina. ([reported](https://eclecticlight.co/2019/11/28/all-aboard-for-catalyst-how-macos-runs-ipados-apps/))

**Normal or not?** In macOS Catalina, it was reported to start when a Catalyst app runs and quit a little while after the last one closes; newer versions may differ.

## What it can reach

- **Entitlements:** 23, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.UIKit.KeyboardManagement.hosted`, `com.apple.UIKit.statusbarserver`, `com.apple.frontboard.systemappservices`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.containers`, `com.apple.private.security.storage.universalaccess`

**Other:** `application-identifier`, `com.apple.QuartzCore.displayable-context`, `com.apple.accessibility.api`, `com.apple.application-identifier`, `com.apple.assertiond.system-shell`, `com.apple.backboard.client`, `com.apple.frontboard.app-badge-value-access`, `com.apple.frontboard.application-process-handle`, `com.apple.frontboard.debugapplications`, `com.apple.frontboard.keyboard-focus`, `com.apple.frontboard.launchapplications`, `com.apple.multitasking.systemappassertions`, `com.apple.multitasking.termination`, `com.apple.multitasking.unlimitedassertions`, `com.apple.private.UIKitSystemApp.system-app`, `com.apple.private.xpc.launchd.app-server`, `com.apple.runningboard.endowment-originator`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.primitiveattribute`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`

</details>

## launchd jobs

- `com.apple.uikitsystemapp` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.uikitsystemapp.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [All aboard for Catalyst: how macOS runs iPadOS apps](https://eclecticlight.co/2019/11/28/all-aboard-for-catalyst-how-macos-runs-ipados-apps/) (The Eclectic Light Company, 2019-11-28): When the process starts and quits, and the subsystems inside it.

## Not known yet

- A supported way to turn it off
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss UIKitSystem

Seen it use too much CPU, or know what is missing here? [Open an issue about UIKitSystem](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UIKitSystem%3A%20&process=UIKitSystem) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UIKitSystem%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uikitsystem.md)
