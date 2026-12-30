---
name: "colorsyncd"
summary: "Background daemon for ColorSync, the macOS framework that manages color profiles for displays and other devices."
summary_basis: documented
path: "/usr/libexec/colorsyncd"
kind: daemon
launchd_labels: ["com.apple.colorsyncd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# colorsyncd

Background daemon for ColorSync, the macOS framework that manages color profiles for displays and other devices.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Display color profiles, ColorSync Utility, External and virtual displays |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about colorsyncd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22colorsyncd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=colorsyncd%3A%20&process=colorsyncd) |

## What it does

launchd runs it as root for the Mach service com.apple.colorsyncd; its man page says it has no configuration options and should not be run manually. Developers have seen it busy together with colorsync.displayservices and colorsync.useragent, but Apple does not document how they split the work.

**History.** The man page is dated November 17, 2014, and also appears in a macOS Mojave archive.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.colorsyncd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/colorsyncd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.5 to 1.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- One user disabled it and colorsync.useragent on macOS 26.3.1. BetterDisplay then used a system default profile. The user warned that some apps that rely on ColorSync might have issues. ([reported](https://github.com/waydabber/BetterDisplay/discussions/5357))
- Probably new display registration and color profile lookup. (inferred)

## Why it gets busy

- An app or test tool creates virtual displays with a new serial number each time, and macOS keeps a device entry and profile for each. ([reported](https://github.com/tielemans-dev/woven/pull/4855))
- Hundreds of old display entries are registered. One Mac on macOS 27.3.1 had 389, which took 14 seconds to list. ([reported](https://github.com/AmrAbuElyazid/Hop-browser/issues/112))
- A monitor is switched off but still plugged in over HDMI. On one macOS 26 Mac mini this started a loop of display profile rewrites. ([reported](https://github.com/clintcan/macrdp/pull/362/files))
- A second virtual screen connects in BetterDisplay. One user on macOS 26.3.1 saw a hang with high CPU use. The cause was not confirmed. ([reported](https://github.com/waydabber/BetterDisplay/discussions/5357))

**Normal or not?** In developer reports, the ColorSync processes dropped to 0% CPU once stale display entries were removed. Hours of steady use, or profiles rewritten about every minute, matched the reported problems.

## What you can do

- Look in /Library/ColorSync/Profiles/Displays for many virtual display profiles. If one app made them, update it or report that its display serial number changes on each launch. **Risk:** Looking changes nothing. A fixed app does not remove old entries. ([reported](https://dev.to/vishwas3000/the-mac-got-slower-and-quitting-the-app-didnt-fix-it-1jod))
- Turn on or unplug a connected monitor that stays switched off. For a Mac without a monitor, the author suggests an HDMI dummy plug. **Risk:** Meant as prevention: in the report, turning the monitor back on did not end a running loop. ([reported](https://github.com/clintcan/macrdp/pull/362/files))
- For developers: remove stale virtual displays with ColorSyncUnregisterDevice as root. Without root the call reports success but removes nothing. **Risk:** The wrong device unregisters a real display. Target only entries your own tool created. ([reported](https://github.com/AmrAbuElyazid/Hop-browser/issues/112))
- Last resort from one report: delete /Library/Caches/ColorSync/com.apple.colorsync.devices, then force the three ColorSync processes to restart. **Risk:** One person's workaround, not an Apple procedure. The report does not mention a backup or say what is lost. Custom profile assignments may be affected, so back up the file first. ([reported](https://github.com/clintcan/macrdp/pull/362/files))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.colorsyncd`.

## Files

- `/Library/ColorSync/Profiles/Displays/`: Holds an .icc profile for each display macOS has seen, even after the display is gone. ([source](https://dev.to/vishwas3000/the-mac-got-slower-and-quitting-the-app-didnt-fix-it-1jod))
- `/Library/Caches/ColorSync/com.apple.colorsync.devices`: ColorSync's display registry, according to one developer. It shrank from 86 KB to 1.2 KB after a rebuild. ([source](https://github.com/clintcan/macrdp/pull/362))

## launchd jobs

- `com.apple.colorsyncd` (daemon): `/System/Library/LaunchDaemons/com.apple.colorsyncd.plist`

## Security history

- [CVE-2022-26730](https://support.apple.com/en-us/HT213488), fixed in macOS Ventura 13: Processing a maliciously crafted image may lead to arbitrary code execution. Apple names the component ColorSync, not this process.
- [CVE-2021-30942](https://support.apple.com/en-us/HT212978), fixed in macOS Monterey 12.1: Processing a maliciously crafted image may lead to arbitrary code execution. Apple names the component ColorSync, not this process.
- [CVE-2021-30926](https://support.apple.com/en-us/HT212978), fixed in macOS Monterey 12.1: Processing a maliciously crafted image may lead to arbitrary code execution. Apple names the component ColorSync, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [UI test monitors pile up in macOS and slow the Mac down](https://github.com/AmrAbuElyazid/Hop-browser/issues/112) (GitHub, 2026-12-26): Before and after figures on macOS 27.3.1, and the root requirement for removing entries.
2. [docs: a switched-off monitor can trap ColorSync in a loop that slows sessions](https://github.com/clintcan/macrdp/pull/362) (GitHub, 2026-12-08): Explains the loop started by a powered-off HDMI monitor, and how deleting the display registry ended it.
3. [The Mac got slower, and quitting the app didn't fix it](https://dev.to/vishwas3000/the-mac-got-slower-and-quitting-the-app-didnt-fix-it-1jod) (DEV Community, 2026-09-01): Measures all three ColorSync processes, samples the hot path, and traces the load to changing serial numbers.
4. [fix (tools): stop the headless test display from leaving a color profile behind on every run](https://github.com/pluk-inc/markdown-preview/pull/759) (GitHub, 2026-12-02): Shows that deleting .icc files leaves the device entries, and how fixed serial slots avoid the buildup.
5. [ColorSync hang in MacOS Tahoe 26.3.1 - solved by disabling colorsyncd and colorsync.useragent](https://github.com/waydabber/BetterDisplay/discussions/5357) (GitHub, 2026-04-27): User reports and maintainer replies on hangs with several virtual screens. The workaround disables ColorSync services.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss colorsyncd

Seen it use too much CPU, or know what is missing here? [Open an issue about colorsyncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=colorsyncd%3A%20&process=colorsyncd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22colorsyncd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/colorsyncd.md)
