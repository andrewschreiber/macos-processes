---
name: "audioanalyticsd"
summary: "Collects and analyzes audio usage data for diagnostics and usage reporting, for users who opted in to reporting."
summary_basis: documented
path: "/usr/libexec/audioanalyticsd"
kind: daemon
launchd_labels: ["com.apple.audioanalyticsd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# audioanalyticsd

Collects and analyzes audio usage data for diagnostics and usage reporting, for users who opted in to reporting.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Share Mac Analytics, Audio playback in apps |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about audioanalyticsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22audioanalyticsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=audioanalyticsd%3A%20&process=audioanalyticsd) |

## What it does

Apple's man page calls it a launch agent with no configuration options, not to be run manually, but on macOS 27.3 its launchd job is a daemon that runs as root. It offers the Mach service com.apple.audioanalyticsd, which a developer reports can be named in errors logged by audio playback calls in sandboxed apps.

**History.** The man page is dated 2022. A user reported the process on macOS Sonoma 14.4. The release that first included it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.audioanalyticsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/audioanalyticsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0.05 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 304 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.audioanalyticsd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably only audio usage and diagnostic reporting. No source found has tested what else depends on it. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics opts out of reporting. No source confirms that the process then stops running.

## Why it gets busy

- One MacBook Air user reported it near 99% CPU after upgrading to macOS Sonoma 14.4, even after quitting apps. No cause was confirmed. ([reported](https://web.archive.org/web/20261116203429/https://discussions.apple.com/thread/255532304), not rechecked)

## What you can do

- For high CPU use, turn off Share Mac Analytics in System Settings \> Privacy & Security \> Analytics & Improvements. This is a forum reply's guess, and nobody is known to have confirmed it. **Risk:** Stops sharing all Mac analytics with Apple, including non-audio crash and usage information. ([reported](https://web.archive.org/web/20261116203429/https://discussions.apple.com/thread/255532304), not rechecked)
- App developers: if a sandboxed app logs that com.apple.audioanalyticsd is missing from its mach-lookup exceptions, do not count on adding the exception. One project reports that it fails App Store Connect validation with error 90285. **Risk:** The message may stay in the log. ([reported](https://github.com/jessiegibson/deep-state/pull/30))

## What it can reach

- **Entitlements:** 31, among them kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.audioanalyticsd`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.audioanalytics.helper.service`, `com.apple.bluetooth.internal`, `com.apple.bluetooth.system`, `com.apple.diagnosticpipeline.request`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.launchservices.MoveDocumentOnOpen`, `com.apple.private.AppleProcessorTrace.CarveoutProperty`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.attentionawareness`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.writer`, `com.apple.private.roots-installed-read-only`, `com.apple.private.rtcreportingd`, `com.apple.private.stackshot.stats`, `com.apple.private.sysdiagnose`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.security.ts.springboard-services`, `com.apple.springboard.CFUserNotification`, `com.apple.tailspin.config-apply`, `com.apple.tailspin.dump-output`

</details>

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: If false, the device does not automatically submit diagnostic reports to Apple. Available since macOS 10.13. Apple's entry does not name audioanalyticsd. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.audioanalyticsd` (daemon): `/System/Library/LaunchDaemons/com.apple.audioanalyticsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Correct audioanalyticsd entitlement guidance in status and runbook](https://github.com/jessiegibson/deep-state/pull/30) (GitHub, 2026-08-04): A December 2026 documentation fix recording that the project removed the sandbox exception after App Store Connect error 90285.
2. [MGL Weekly Report \#118 - Audio Playback Issues in Sandboxed macOS Apps](https://note.com/acerola_software/n/n0a1d0cc6e473?hl=en) (note.com, 2026-05-10): A developer traces the sandbox error to specific audio API calls and lists failed workarounds.
3. [MacBook after macOS Sonoma update, "audio…](https://web.archive.org/web/20261116203429/https://discussions.apple.com/thread/255532304) (Apple Community, archived copy): The one user report found of high CPU use, on Sonoma 14.4.
4. [com.apple.audioanalyticsd - inframac](https://inframac.run/services/com.apple.audioanalyticsd) (inframac.run): Service catalog entry for server admins, noting SIP limits when turning services off.

## Not known yet

- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss audioanalyticsd

Seen it use too much CPU, or know what is missing here? [Open an issue about audioanalyticsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=audioanalyticsd%3A%20&process=audioanalyticsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22audioanalyticsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/audioanalyticsd.md)
