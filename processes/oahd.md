---
name: "oahd"
summary: "Rosetta 2 background service that manages translated copies of Intel code so Intel apps run on Apple silicon Macs."
summary_basis: reported
path: "/usr/libexec/rosetta/oahd"
kind: daemon
launchd_labels: ["com.apple.oahd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# oahd

Rosetta 2 background service that manages translated copies of Intel code so Intel apps run on Apple silicon Macs.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_oahd |
| Starts | On demand |
| Connected with | Rosetta 2, Intel-based apps on Apple silicon, Open using Rosetta option in an app's Get Info window, Intel plug-ins and command-line tools |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about oahd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22oahd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=oahd%3A%20&process=oahd) |

## What it does

oahd checks its cache for an ahead-of-time (AOT) translation and, if none exists, runs oahd-helper to create one. This comes from researchers and Mac admins; Apple documents Rosetta, but no Apple description of oahd was found.

**History.** Admins reported in July 2021 that, from macOS 11.5, com.apple.oahd.plist no longer showed whether Rosetta was installed, so they checked for a running oahd. Apple says Rosetta is available through macOS 27; from macOS 28 it will support only certain older games.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.oahd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/rosetta/oahd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Intel-only apps and command-line tools would probably fail to start on Apple silicon, because translations and cache lookups need oahd. (inferred)
- Admin scripts that test for Rosetta with pgrep oahd would report it as not installed. ([reported](https://community.jamf.com/t5/jamf-pro/how-to-check-if-rosetta2-is-installed-macos-11-5/m-p/253078))

## Why it gets busy

- An Intel program starts without a cached translation, so oahd runs oahd-helper. ([reported](https://ffri.github.io/ProjectChampollion/part1))
- Intel programs launch for the first time after a macOS update, which Mandiant found deletes the old cache. ([reported](https://cloud.google.com/blog/topics/threat-intelligence/rosetta2-artifacts-macos-intrusions/))
- Apps not built for Apple silicon are used. One M1 user saw high CPU use in oahd-helper. ([reported](https://gori.me/macosx/macos-tips/135485))

**Normal or not?** Translation work when an Intel app has no cached copy is expected. The log shows \\"Aot lookup request\\", then either \\"Using cached aot\\" or \\"Translating image\\" and \\"Translation finished\\".

## What you can do

- On macOS 27 or later, view the Intel-based Apps details in System Settings \> General \> About, then install Apple silicon versions where they exist. **Risk:** Third-party plug-ins and add-ons may need separate updates. The list covers only recently used apps and those in common locations. ([documented](https://support.apple.com/en-ae/102527))
- For a Universal app, choose Get Info in Finder and turn off "Open using Rosetta". **Risk:** Intel-only plug-ins and add-ons will not load. ([documented](https://support.apple.com/en-ae/102527))
- After upgrading to macOS 27, check that Rosetta is still installed; upgrades before macOS 27.2 removed it. **Risk:** Intel apps still need replacing: macOS 27 is the final release with full Rosetta support. ([reported](https://www.macrumors.com/2026/10/27/macos-27-2-stops-removing-rosetta/))

## What it can reach

- **Entitlements:** 6, among them protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.oahd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.oahd`

**Kernel and hardware:** `com.apple.private.kernel.global-proc-info`

**Other:** `com.apple.private.coalition-spawn`, `com.apple.private.ecosystemanalytics.rosetta`, `com.apple.private.oahd`, `com.apple.private.sandbox.profile`

</details>

## Files

- `/var/db/oah/`: Cache of translated code (.aot files), owned by \_oahd and protected by System Integrity Protection. Creation times can show when an Intel binary first ran. ([source](https://cloud.google.com/blog/topics/threat-intelligence/rosetta2-artifacts-macos-intrusions/))
- `/Library/Apple/usr/libexec/oah/`: Rosetta components. A test on macOS 27.2.1 found one entry before installation and five after. ([source](https://computingforgeeks.com/rosetta-2-apple-silicon/))

## Management profile keys

- `allowRosettaUsageAwareness`: Can turn off the Rosetta usage awareness notification on macOS 26.4 or later. ([source](https://support.apple.com/en-al/guide/deployment/dep739685973/web))

## launchd jobs

- `com.apple.oahd` (daemon): `/System/Library/LaunchDaemons/com.apple.oahd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Rosetta 2 on Apple silicon](https://computingforgeeks.com/rosetta-2-apple-silicon/) (ComputingForGeeks, 2026-11-26): Tests on macOS 27.2.1 what is present before and after Rosetta is installed.
2. [Rosetta 2 artifacts in macOS intrusions](https://cloud.google.com/blog/topics/threat-intelligence/rosetta2-artifacts-macos-intrusions/) (Google Cloud Blog (Mandiant), 2025-03-03): Shows defenders how the cache, file events and logs reveal past runs of Intel binaries.
3. [Project Champollion: Reverse-engineering Rosetta 2, part 1](https://ffri.github.io/ProjectChampollion/part1) (FFRI Security, 2021-02-19): Explains how oahd and oahd-helper divide work and how cache folders are named.
4. [Running Intel code on your M1 Mac: Rosetta 2 and OAH](https://eclecticlight.co/2021/01/22/running-intel-code-on-your-m1-mac-rosetta-2-and-oah/) (The Eclectic Light Company, 2021-01-22): Shows a translation's log entries and timing; comments discuss cache size.
5. [How to check if Rosetta2 is installed macOS 11.5](https://community.jamf.com/t5/jamf-pro/how-to-check-if-rosetta2-is-installed-macos-11-5/m-p/253078) (Jamf Nation, 2021-07-26): Gives admins a script that checks for Rosetta by its running process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss oahd

Seen it use too much CPU, or know what is missing here? [Open an issue about oahd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=oahd%3A%20&process=oahd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22oahd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/oahd.md)
