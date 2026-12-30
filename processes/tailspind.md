---
name: "tailspind"
summary: "Helper daemon for Apple's tailspin tool, which continuously samples callstacks and selected kernel events to save recent activity for diagnosis."
summary_basis: documented
path: "/usr/libexec/tailspind"
kind: daemon
launchd_labels: ["com.apple.tailspind"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tailspind

Helper daemon for Apple's tailspin tool, which continuously samples callstacks and selected kernel events to save recent activity for diagnosis.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | tailspin command line tool, Shift-Control-Option-Command-Comma shortcut that saves a tailspin file when tailspin is enabled |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26) |
| Discuss | [GitHub issues about tailspind](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tailspind%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tailspind%3A%20&process=tailspind) |

## What it does

launchd runs tailspind as root, and Apple's man page says only tailspin(1) should use it. Saved files cover roughly the 20 seconds before the save and open in ktrace, spindump or fs\_usage.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tailspind"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tailspind`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.tailspind`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably the tailspin tool's functions, such as saving recent trace data. (inferred)

**Supported way to turn it off.** sudo tailspin disable (undo with sudo tailspin enable)

## Why it gets busy

- Constant CPU use together with spindump, at least one core each, cause not given, in one user's macOS 10.14 beta report. ([reported](https://github.com/lionheart/openradar-mirror/issues/20195))
- Probably saving and symbolicating a tailspin file, since tailspin does both and the daemon has a symbolication entitlement. (inferred)

## What you can do

- Check the configuration with tailspin info in Terminal. If collection is on and you do not need it, run sudo tailspin disable. **Risk:** Persists across reboots and upgrade installs. Recent activity is not recorded for diagnosing hangs. No source confirms that this cures high CPU use. ([documented](https://keith.github.io/xcode-man-pages/tailspin.1.html))
- If someone changed the sampling periods, filter or buffer size, restore the system default with sudo tailspin reset. **Risk:** Removes all custom configuration. ([documented](https://keith.github.io/xcode-man-pages/tailspin.1.html))

## What it can reach

- **Entitlements:** 21, among them protected system storage (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.tailspind`, `com.apple.tailspind.ktrace_background`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.spindump`

**Kernel and hardware:** `com.apple.private.kernel.get-kext-info`, `com.apple.private.kernel.ktrace-background`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.computesafeguards.managing.allow`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.duet.activityscheduler.allow`, `com.apple.logd.admin`, `com.apple.private.AppleProcessorTrace.Trace`, `com.apple.private.biome.read-only`, `com.apple.private.ktrace-allow`, `com.apple.private.logging.diagnostic`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.roots-installed-read-only`, `com.apple.private.stackshot`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.system-groups`, `com.apple.system-task-ports.read`, `com.apple.tailspin.config-apply`, `com.apple.tailspin.symbolication`, `com.apple.trial.status.deployment-environment.allow`

</details>

## launchd jobs

- `com.apple.tailspind` (daemon): `/System/Library/LaunchDaemons/com.apple.tailspind.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [tailspin(1) General Commands Manual](https://keith.github.io/xcode-man-pages/tailspin.1.html) (keith.github.io, 2016-06-22): Mirror of Apple's man page with every subcommand, sampling option and filter setting.
2. [42803599: spindump and tailspind run constantly and eat up all CPU](https://github.com/lionheart/openradar-mirror/issues/20195) (github.com, 2018-08-01): Copy of the macOS 10.14 beta bug report to Apple about constant CPU use.
3. [Idle Lightroom Classic - high CPU usage Mac](https://community.adobe.com/t5/lightroom-classic-discussions/idle-lightroom-classic-high-cpu-usage-mac/td-p/9761077) (community.adobe.com, 2018-03-11): One user blames spindump and tailspind for idle Lightroom load. The original poster did not see the same.

## Not known yet

- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss tailspind

Seen it use too much CPU, or know what is missing here? [Open an issue about tailspind](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tailspind%3A%20&process=tailspind) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tailspind%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tailspind.md)
