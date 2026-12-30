---
name: "MenuBarAgent"
summary: "Provides the Mac menu bar. On macOS 27 it draws the whole bar, including other apps' icons, as one window."
summary_basis: reported
path: "/System/Library/CoreServices/MenuBarAgent.app/Contents/MacOS/MenuBarAgent"
kind: agent
launchd_labels: ["com.apple.MenuBarAgent"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MenuBarAgent

Provides the Mac menu bar. On macOS 27 it draws the whole bar, including other apps' icons, as one window.

macOS 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/menubaragent)

## Why is MenuBarAgent using so much CPU?

- A menu bar app that animates or updates its icon often, such as Alcove in one test. ([github.com](https://github.com/jizhi0v0/macos27-beta-issues/issues/20), reported)
- A menu bar item that keeps changing its width. One developer measured about 30 ms or more of CPU time per change. ([github.com](https://github.com/DaveyHert/Dishylink/pull/131), reported)
- Memory growth while the Mac is locked and an item keeps changing width. A developer saw this on 27.2.1 and says it no longer happens on 27.3.1. ([github.com](https://github.com/DaveyHert/Dishylink/pull/131), reported)
- A hang on a 27.0 beta (26A5378j), where CodexBar status item updates appeared to cause an endless layout loop on the main thread. ([github.com](https://github.com/steipete/CodexBar/issues/2306), reported)
- An idle CPU problem in macOS 27.0 beta 2 (26A5368g). The tester found it gone in later betas. ([github.com](https://github.com/jizhi0v0/macos27-beta-issues/blob/main/issues/apple-menubaragent-idle-cpu.md), reported)

**Normal or not?** One tester on the 27.0 betas saw it stay close to idle unless a menu bar app was updating its icon. Use that stays high after you quit all menu bar apps does not fit that pattern.

## What you can do

- Quit any animated menu bar app, then check again. In one test, quitting Alcove cut CPU use from about 22% to almost zero. **Risk:** Each app's features stop until you reopen it. ([github.com](https://github.com/jizhi0v0/macos27-beta-issues/issues/20), reported)
- If a menu bar app shows live text, a fixed-width or icon-only display, if offered, may lower CPU use. **Risk:** Less detail in the menu bar. ([github.com](https://github.com/DaveyHert/Dishylink/pull/131), inferred)
- If it hangs, quit the app that triggers it, then run: killall MenuBarAgent. One user reported more normal behavior afterward on a 27.0 beta. **Risk:** The menu bar probably disappears briefly. The problem can return if the same app runs again. ([github.com](https://github.com/steipete/CodexBar/issues/2306), reported)

## Is MenuBarAgent a virus?

The genuine MenuBarAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MenuBarAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/MenuBarAgent.app/Contents/MacOS/MenuBarAgent`.

## Can I disable MenuBarAgent?

- The menu bar and its icons, until launchd restarts the process. (inferred)
- Apps that add a menu bar icon can block at launch while it hangs, as seen on a 27.0 beta. ([github.com](https://github.com/steipete/CodexBar/issues/2306), reported)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does MenuBarAgent do?

Apple's man page says users should not run it manually; launchd starts it for each logged-in user and keeps it alive. Its entitlements and ActivityKit frameworks suggest that it also handles Live Activities, but no source found confirms that.

**Starts.** Kept running by launchd.

**Connected with.** Menu bar, Menu bar icons of third-party apps, System Settings \> Menu Bar.

**History.** New in macOS 27, according to developers of menu bar tools. One tester says ControlCenter handled the menu bar on macOS 26. The change broke older menu bar managers that relied on a separate window for each item.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 15 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.35 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 13 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 31, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.MenuBarAgent.systemservices`.

<details><summary>All 31 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.get-identity-for-credential`

**Kernel and hardware**

- `com.apple.private.iokit.darkwake-control`

**Other**

- `com.apple.QuartzCore.system-layers`
- `com.apple.backboardd.detachTouches`
- `com.apple.private.SkyLight.synchronous-display-reconfig`
- `com.apple.private.SkyLight.systemgestures`
- `com.apple.private.activitykit.activityAuthorizationListener`
- `com.apple.private.activitykit.activityAuthorizer`
- `com.apple.private.backgroundtaskmanagement.manage`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.menubar.system-banners`
- `com.apple.private.replicator.controller`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.alertPresenter`
- `com.apple.private.sessionkit.listener`
- `com.apple.private.sessionkit.presentationAssertionRequester`
- `com.apple.private.sessionkit.sessionFinisher`
- `com.apple.private.sharing.unlock-manager`
- `com.apple.private.skylight.menubaragent`
- `com.apple.private.skylight.plugin-power`
- `com.apple.private.windowmanager`
- `com.apple.runningboard.assertions.frontboard`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.exception.process-info`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.MenuBarAgent` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.MenuBarAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Support the macOS 27 menu bar hosted by MenuBarAgent (\#40)](https://github.com/pnikolaidis/icemelt/pull/46) (GitHub, 2026-09-16): For developers: the menu bar window change and how a tool can list items through accessibility.
2. [Keep the menu bar readout one width at every rate](https://github.com/DaveyHert/Dishylink/pull/131) (GitHub, 2026-12-26): Compares CPU time and memory growth on 27.2.1 and 27.3.1, and shows how an app can avoid the cost.
3. [\[Bug\]: \[macOS 27\] Hiding any menu bar item also hides Fast User Switching (username)](https://github.com/teddychan/ice-2-macos/issues/136) (GitHub, 2026-11-03): Why some system controls vanish when the Ice app hides items on macOS 27.
4. [apple-menubaragent-idle-cpu.md](https://github.com/jizhi0v0/macos27-beta-issues/blob/main/issues/apple-menubaragent-idle-cpu.md) (GitHub, 2026-08-19): CPU measurements for 27.0 betas 2 to 6. Betas 2 and 4 were also tested after quitting menu bar apps.
5. [CodexBar's status item updates trigger a MenuBarAgent hang/spin on macOS 27 (Golden Gate) beta](https://github.com/steipete/CodexBar/issues/2306) (GitHub, 2026-07-18): Process samples, hang reports and an Apple feedback number for a hang tied to one app.

## What is missing

A supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about MenuBarAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MenuBarAgent%3A%20&process=MenuBarAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MenuBarAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
