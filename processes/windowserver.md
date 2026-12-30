---
name: "WindowServer"
summary: "Manages windows, combines them into each display's image, and routes keyboard, mouse and trackpad events to apps."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/SkyLight.framework/Resources/WindowServer"
kind: daemon
launchd_labels: ["com.apple.WindowServer"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WindowServer

Manages windows, combines them into each display's image, and routes keyboard, mouse and trackpad events to apps.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/windowserver)

## Why is WindowServer using so much CPU?

- Many open windows and tabs, even hidden ones, several Spaces, or multiple displays. ([eclecticlight.co](https://eclecticlight.co/2025/12/13/explainer-windowserver-2/), reported)
- Stage Manager, which can substantially increase CPU and memory use. ([eclecticlight.co](https://eclecticlight.co/2025/12/13/explainer-windowserver-2/), reported)
- Apps with an old Electron version on macOS 26. Electron overrode a private AppKit method for window corners, which kept the GPU busy when window shadows were on. ([releases.electronjs.org](https://releases.electronjs.org/pr/48376), reported)
- Photoshop 27.5 and later on macOS 26 and 27 with Application Frame on. Users report high GPU use. ([community.adobe.com](https://community.adobe.com/bug-reports-711/p-macos26-photoshop-v27-5-later-extremely-high-gpu-usage-from-the-windowserver-process-1558221/index1.html), reported)

**Normal or not?** It runs all the time, and its work grows with windows, Spaces and displays. Repeated crashes are not normal and suggest a graphics driver or hardware problem, says The Eclectic Light Company.

## What you can do

- Update Electron apps. The shadow fix is in Electron 36.9.2, 37.6.0, 38.2.0 and 39.0.0-alpha.7. **Risk:** Little risk. Each app must ship the newer Electron itself. ([releases.electronjs.org](https://releases.electronjs.org/pr/48376), reported)
- Close windows and tabs, use fewer Spaces, turn off Stage Manager, and quit unneeded apps. **Risk:** You lose that window layout. Save open work first. ([eclecticlight.co](https://eclecticlight.co/2025/12/13/explainer-windowserver-2/), reported)
- For Photoshop, turn off Window \> Application Frame, or set the display to 60 Hz. **Risk:** Changes the Photoshop layout or makes motion less smooth. Users say that Application Frame is grayed out in some later versions. ([community.adobe.com](https://community.adobe.com/bug-reports-711/p-macos26-photoshop-v27-5-later-extremely-high-gpu-usage-from-the-windowserver-process-1558221/index1.html), reported)
- If a display arrangement stays wrong, follow Plugable's steps to remove the WindowServer preference files and restart the Mac. **Risk:** You must set resolution, position and rotation again. Plugable advises a full backup first. The page is from 2024 and names no macOS version. ([kb.plugable.com](https://kb.plugable.com/macos-related/how-do-i-remove-display-configurations-or-reset-display-persistence-in-macos), reported)

## Is WindowServer a virus?

The genuine WindowServer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.WindowServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SkyLight.framework/Resources/WindowServer`.

## Can I disable WindowServer?

- All displays freeze. ([eclecticlight.co](https://eclecticlight.co/2025/12/13/explainer-windowserver-2/), reported)
- Input no longer reaches apps. ([eclecticlight.co](https://eclecticlight.co/2025/12/13/explainer-windowserver-2/), reported)
- The Mac can panic and restart, reporting "userspace watchdog timeout: no successful checkins from WindowServer". ([developer.apple.com](https://developer.apple.com/forums/thread/852960), reported)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does WindowServer do?

launchd starts it as a system daemon, and it works from the moment the login window appears. Apple's man page says that users do not start it and that it has no options.

**Starts.** On demand.

**Connected with.** Windows and the desktop, External displays, Spaces and Stage Manager, Keyboard, mouse and trackpad input, Screenshots and screen sharing.

**History.** The Eclectic Light Company says that it began as the Quartz Compositor, later was part of Core Graphics, and is now part of SkyLight.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 213 MB |
| CPU time, idle desktop | 4.1 s in 30 minutes, 11.83 s in the first hour after startup |
| Wakeups, idle desktop | 4019 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 149 to 173 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, keyboard and mouse events, sending keyboard and mouse events, screen recording.
- **Entitlements:** 61, among them private user data (2), credentials and keys (4), kernel and hardware (15). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.CARenderServer`, `com.apple.CoreDisplay.Notification`, `com.apple.CoreDisplay.master`.

<details><summary>All 61 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys**

- `com.apple.keystore.fdr-access`
- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`

**Kernel and hardware**

- `com.apple.aop.hid-device.user-client`
- `com.apple.hid.heartrate-access`
- `com.apple.hid.manager.user-access-device`
- `com.apple.hid.manager.user-access-privileged`
- `com.apple.hid.manager.user-access-protected`
- `com.apple.hid.multitouch.user-access`
- `com.apple.hid.system.server-access`
- `com.apple.hid.system.user-access-service`
- `com.apple.hid.transport.user-access`
- `com.apple.private.hid.client.admin`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.iokit.displayservice`
- `com.apple.private.iokit.rootdomain-set-property`
- `com.apple.private.kernel.work-interval`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.AppleNVMeEAN.allow`
- `com.apple.QuartzCore.debug`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.UNCUserNotification`
- `com.apple.afk.user`
- `com.apple.aop.user-client`
- `com.apple.appledfr.client`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.nsxpc`
- `com.apple.bluetooth.system`
- `com.apple.developer.allow-connection-port-with-port-array`
- `com.apple.diagnosticpipeline.request`
- `com.apple.hidpreferences.privileged`
- `com.apple.internal.display-params-access-privileged`
- `com.apple.iohideventsystem.server`
- `com.apple.private.AmbientDisplay.messaging`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `com.apple.private.allow-explicit-graphics-priority`
- `com.apple.private.biome.read-write`
- `com.apple.private.cecd.control`
- `com.apple.private.cecd.observer`
- `com.apple.private.colorsync.privileged`
- `com.apple.private.dfr.brightness-access`
- `com.apple.private.exclaves.conclave-host`
- `com.apple.private.exclaves.indicator_min_on_time`
- `com.apple.private.gain-map-access`
- `com.apple.private.gpuwrangler`
- `com.apple.private.graphics-restart-no-kill`
- `com.apple.private.iog.displayassertion`
- `com.apple.private.iomfb.set-block`
- `com.apple.private.iomfb.set-block-client-profile`
- `com.apple.private.iosurfaceinfo`
- `com.apple.private.master-sync-generator.user-access`
- `com.apple.private.spatialconnect`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.runningboard.assertions.fuseboard`
- `com.apple.runningboard.process-state`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.systemstatus.domains`

</details>

## Files

- `~/Library/Preferences/ByHost/com.apple.windowserver.*.plist`: One user's display configuration, according to Plugable. ([source](https://kb.plugable.com/macos-related/how-do-i-remove-display-configurations-or-reset-display-persistence-in-macos))
- `/Library/Preferences/com.apple.windowserver.plist`: Display configuration for the whole system, according to Plugable. ([source](https://kb.plugable.com/macos-related/how-do-i-remove-display-configurations-or-reset-display-persistence-in-macos))

## launchd jobs

- `com.apple.WindowServer` (daemon): `/System/Library/LaunchDaemons/com.apple.WindowServer.plist`

## Security history

- [CVE-2025-43310](https://support.apple.com/en-us/125110), fixed in macOS Tahoe 26: An app may be able to trick a user into copying sensitive data to the pasteboard.
- [CVE-2025-24247](https://support.apple.com/122373), fixed in macOS Sequoia 15.4: An attacker may be able to cause unexpected app termination.
- [CVE-2025-24241](https://support.apple.com/122373), fixed in macOS Sequoia 15.4: An app may be able to trick a user into copying sensitive data to the pasteboard.
- [CVE-2024-54539](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to capture keyboard events from the lock screen.
- [CVE-2023-42940](https://support.apple.com/HT214048), fixed in macOS Sonoma 14.2.1: A user who shares their screen may unintentionally share the incorrect content.

## Discussion elsewhere

1. [P: (MacOS26) Photoshop v27.5 & later extremely high GPU usage from the WindowServer process](https://community.adobe.com/bug-reports-711/p-macos26-photoshop-v27-5-later-extremely-high-gpu-usage-from-the-windowserver-process-1558221/index1.html) (Adobe Community, 2026-04-19): Users' GPU measurements on macOS 26 and 27, workarounds, and Adobe staff replies.
2. [Repeated WindowServer watchdog kernel panics with DCP immediate\_swap\_denied on macOS 27.0.1](https://developer.apple.com/forums/thread/852960) (Apple Developer Forums, 2026-10): Panic timeline and log lines from a Mac mini. It had no replies when checked.
3. [Electron Apps Causing System-Wide Lag on Tahoe](https://mjtsai.com/blog/2025/09/30/electron-apps-causing-system-wide-lag-on-tahoe/) (Michael Tsai, 2025-09-30): Cause, workarounds, scripts that find old Electron apps, and the reported fix in the macOS 26.2 betas.
4. [Electron pull request 48376](https://releases.electronjs.org/pr/48376) (Electron Releases, 2025-09-26): The Electron fix's code change, cause and every release that contains it.
5. [Explainer: WindowServer](https://eclecticlight.co/2025/12/13/explainer-windowserver-2/) (The Eclectic Light Company, 2025-12-13): Clear overview of its work, load and failures.

## What is missing

A supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about WindowServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WindowServer%3A%20&process=WindowServer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WindowServer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
