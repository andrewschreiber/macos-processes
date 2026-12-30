---
name: "TouchBarServer"
summary: "Provides Core Animation rendering for apps that show controls in the Touch Bar on MacBook Pro models that have one."
summary_basis: documented
path: "/usr/libexec/TouchBarServer"
kind: daemon
launchd_labels: ["com.apple.touchbarserver"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TouchBarServer

Provides Core Animation rendering for apps that show controls in the Touch Bar on MacBook Pro models that have one.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/touchbarserver)

## Why is TouchBarServer using so much CPU?

- Some users report high CPU use by TouchBarServer and DFRHUD while the Mac sits idle; one, with an external monitor attached, says it ends on using the Mac again. ([discussions.apple.com](https://web.archive.org/web/20261116192324/https://discussions.apple.com/thread/251236040), reported, not rechecked)
- Some users report memory use growing after login to several gigabytes, with no confirmed cause found. ([discussions.apple.com](https://web.archive.org/web/20261118111339/https://discussions.apple.com/thread/253676108), reported, not rechecked)

## What you can do

- If the Touch Bar is frozen, select TouchBarServer in Activity Monitor, click the stop button and choose Force Quit. It restarts by itself. **Risk:** No Touch Bar until the process is back; does not repair failing hardware. ([cultofmac.com](https://www.cultofmac.com/how-to/how-to-fix-frozen-mac-touch-bar), reported)
- To restart both Touch Bar processes, run in Terminal: sudo pkill TouchBarServer. Then run: sudo killall ControlStrip. **Risk:** Needs an administrator password; Touch Bar and Control Strip may disappear briefly. Guide only tested on macOS Catalina. ([9to5mac.com](https://9to5mac.com/2020/01/20/mac-how-to-fix-and-restart-the-touch-bar/), reported)

## Is TouchBarServer a virus?

The genuine TouchBarServer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.touchbarserver"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/TouchBarServer`.

## Can I disable TouchBarServer?

- Apps probably cannot draw their controls in the Touch Bar. (inferred)
- The Control Strip and the Touch Bar function keys would probably be missing too. (inferred)

## What does TouchBarServer do?

launchd runs this render server, as Apple's man page calls it, as a root daemon with four Mach services, including one for rendering and one for plug-ins. Its presence on disk does not mean that the Mac has a Touch Bar.

**Starts.** On demand.

**Connected with.** Touch Bar, Control Strip, System Settings \> Keyboard \> Touch Bar Settings.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 9, among them private user data (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.touchbarserver`, `com.apple.touchbarserver.mig`, `com.apple.touchbarserver.plugin`, `com.apple.touchbarserver.render`.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-device`
- `com.apple.private.hid.client.event-monitor`

**Other**

- `com.apple.QuartzCore.debug`
- `com.apple.appledfr.client`
- `com.apple.developer.allow-connection-port-with-port-array`
- `com.apple.private.SkyLight.touchbar`
- `com.apple.private.iosurfaceinfo`

</details>

## launchd jobs

- `com.apple.touchbarserver` (daemon): `/System/Library/LaunchDaemons/com.apple.touchbarserver.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macbook-fix-touchbar](https://github.com/miquels/macbook-fix-touchbar) (GitHub): Links Touch Bar hardware hangs to watchdog reboots; the workaround adds a sudo rule for every user.
2. [touchbar-guard](https://github.com/g-autof/touchbar-guard) (GitHub): Describes ghost touches and kernel panics on Macs with a dead Touch Bar display. The tool is a third-party daemon.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about TouchBarServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TouchBarServer%3A%20&process=TouchBarServer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TouchBarServer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
