---
name: "colorsync.displayservices"
summary: "Provides ColorSync display services to WindowServer, which draws the screen, and loginwindow, which handles login."
summary_basis: documented
path: "/usr/libexec/colorsync.displayservices"
kind: daemon
launchd_labels: ["com.apple.colorsync.displayservices"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# colorsync.displayservices

Provides ColorSync display services to WindowServer, which draws the screen, and loginwindow, which handles login.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Display color profiles, ColorSync, Login window |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about colorsync.displayservices](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22colorsync.displayservices%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=colorsync.displayservices%3A%20&process=colorsync.displayservices) |

## What it does

This launchd daemon runs as root; its man page says it serves WindowServer through the SkyLight framework, has no configuration options, and should not be run manually. Stack samples in one report show it reading the ColorSync device registry while WindowServer waits to restore color preferences.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.colorsync"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/colorsync.displayservices`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.7 to 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- WindowServer and loginwindow would probably lose display color services, so display profiles might not be applied or updated correctly. (inferred)

## Why it gets busy

- Many leftover display registrations. One Mac on macOS 27.3.1 had 389 registered monitors, 388 of them virtual displays from UI tests. This process and colorsyncd together used 60 to 80% of a core. ([reported](https://github.com/AmrAbuElyazid/Hop-browser/issues/112))
- Software that creates virtual displays with a new serial number each time, because ColorSync keeps a registration for every serial. ([reported](https://github.com/trycua/cua/issues/9513))
- Repeated creation of virtual displays in a test pipeline. The process logged 3282 lines in one minute while re-creating device profiles. The author says the link is inferred, not proven. ([reported](https://github.com/jdrly/swtor-on-mac/issues/56))

**Normal or not?** It may not be running: a user on macOS 27.0 found it present but not running, and thought it starts on demand. In one test, activity settled soon after virtual display use; activity lasting hours matches the reports of leftover display registrations.

## What you can do

- Have virtual display or UI test tools reuse the same display serial numbers, which probably stops new registrations from piling up. **Risk:** Does not remove existing registrations. ([inferred](https://github.com/trycua/cua/issues/9513))
- For developers: remove stale virtual displays with ColorSyncUnregisterDevice, run as root. One user removed 388, and both ColorSync processes dropped to 0% CPU. **Risk:** Without root, the call reportedly returns true but removes nothing. Do not remove a real display's entry. ([reported](https://github.com/AmrAbuElyazid/Hop-browser/issues/112))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.colorsync.displayservices`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.AmbientDisplay.messaging`, `com.apple.private.colorsync.display.profile.services`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Files

- `/Library/ColorSync/Profiles/Displays`: ColorSync saves display profiles here. One report says a profile stays after its monitor is unplugged, but not which ColorSync process writes the files. ([source](https://github.com/AmrAbuElyazid/Hop-browser/issues/112))

## launchd jobs

- `com.apple.colorsync.displayservices` (daemon): `/System/Library/LaunchDaemons/com.apple.colorsync.displayservices.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [UI test monitors pile up in macOS and slow the Mac down](https://github.com/AmrAbuElyazid/Hop-browser/issues/112) (GitHub, 2026-12-26): Measured case of high CPU, traced to the test tool, with a way to remove the stale monitors.
2. [Repeated \`agent\_display\` calls can slow down ColorSync on macOS](https://github.com/trycua/cua/issues/9513) (GitHub, 2026-12-12): Stack samples and timings before and after stale registrations were removed. A second user confirms that registrations persist.
3. [macOS 27: host health always unknown (ColorSync services not running) and display safety latches permanently](https://github.com/ParthJadhav/SpaceO/issues/36) (GitHub, 2026-10-03): Shows that monitoring tools should not assume this process is always running.
4. [Test pipeline: One leased virtual display per phase, with orphan drain and ColorSync settling](https://github.com/jdrly/swtor-on-mac/issues/56) (GitHub, 2026-10-25): Shows heavy logging and CPU use after virtual display churn, and a pipeline that waits for ColorSync to settle.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss colorsync.displayservices

Seen it use too much CPU, or know what is missing here? [Open an issue about colorsync.displayservices](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=colorsync.displayservices%3A%20&process=colorsync.displayservices) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22colorsync.displayservices%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/colorsync.displayservices.md)
