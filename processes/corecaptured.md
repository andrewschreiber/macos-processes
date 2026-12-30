---
name: "corecaptured"
summary: "Saves Wi-Fi logs to disk when a Wi-Fi failure is reported, then quits after one minute without log collection."
summary_basis: documented
path: "/usr/libexec/corecaptured"
kind: daemon
launchd_labels: ["com.apple.corecaptured"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corecaptured

Saves Wi-Fi logs to disk when a Wi-Fi failure is reported, then quits after one minute without log collection.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | Wi-Fi, Wi-Fi diagnostic logs |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about corecaptured](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corecaptured%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corecaptured%3A%20&process=corecaptured) |

## What it does

This root daemon belongs to Apple's CoreCapture logging framework, which, according to a 2018 research manual, keeps traces in a kernel buffer until an error or a manual dump.

**History.** The man page is dated February 27, 2017, but the daemon already appears in an OS X El Capitan (10.11) log from June 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corecaptured"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/corecaptured`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.corecaptured`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably no Wi-Fi capture logs are saved after a failure, leaving less evidence for diagnosis. (inferred)

## Why it gets busy

- A Wi-Fi failure is reported. (documented)
- The Wi-Fi driver hits an error and resets; one OS X 10.11 log shows the capture reason "reinit:2-PSM\_WD". ([reported](https://gist.github.com/mengwong/fa0284d1cce59e9ec89409ca22a4465f))
- Someone starts a manual CoreCapture dump. ([reported](https://ar5iv.arxiv.org/html/1808.07353))

**Normal or not?** Short runs are expected. If it keeps coming back, Wi-Fi failures are probably being reported repeatedly.

## What you can do

- Look in /Library/Logs/CrashReporter/CoreCapture for recent captures; comparing their times and reasons with your Wi-Fi drops may help point to the fault. **Risk:** Reading is harmless, but review files before sharing: they may hold network and hardware details. ([inferred](https://gist.github.com/mengwong/fa0284d1cce59e9ec89409ca22a4465f))

## What it can reach

- **Entitlements:** 16, among them kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.corecaptured`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.private.kernel.get-kext-info`, `com.apple.security.iokit-user-client-class`

**Other:** `AO2CCNT0`, `com.apple.afk.shmem-user`, `com.apple.afk.user`, `com.apple.corecapture.userclient`, `com.apple.corecaptured.remoteservice-access`, `com.apple.developer.hardened-process`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.CacheDelete`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.afk.shmem`, `com.apple.private.power.notifications`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.absolute-path.read-only`

</details>

## Files

- `/Library/Logs/CrashReporter/CoreCapture`: Capture output: driver logs, firmware logs, state snapshots and a Metadata folder, according to the 2018 manual. ([source](https://ar5iv.arxiv.org/html/1808.07353))

## launchd jobs

- `com.apple.corecaptured` (daemon): `/System/Library/LaunchDaemons/com.apple.corecaptured.plist`

## Security history

- [CVE-2023-28181](https://support.apple.com/en-us/120945), fixed in macOS Ventura 13.3: An app may be able to execute arbitrary code with kernel privileges. Apple names the component CoreCapture, not this process.
- [CVE-2020-9949](https://support.apple.com/en-us/102846), fixed in macOS Big Sur 11.0.1: An application may be able to execute arbitrary code with kernel privileges. Apple names the component CoreCapture, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [User Manual for the Apple CoreCapture Framework](https://ar5iv.arxiv.org/html/1808.07353) (arXiv (ar5iv), 2018): Explains capture triggers and each log file's contents, for the framework rather than the daemon by name.
2. [spontaneous wifi failure os x.txt](https://gist.github.com/mengwong/fa0284d1cce59e9ec89409ca22a4465f) (GitHub Gist, 2016-06-25): Shows a full log of the daemon during a Broadcom Wi-Fi driver reset, but no fix.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss corecaptured

Seen it use too much CPU, or know what is missing here? [Open an issue about corecaptured](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corecaptured%3A%20&process=corecaptured) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corecaptured%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/corecaptured.md)
