---
name: "biomed"
summary: "Runs the system-wide part of Biome, Apple's internal framework for recording device and app activity, passing events to system processes in real time."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/BiomeStreams.framework/Support/biomed"
kind: daemon
launchd_labels: ["com.apple.biomed"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# biomed

Runs the system-wide part of Biome, Apple's internal framework for recording device and app activity, passing events to system processes in real time.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_biome

[Web page with charts](https://usesour.com/docs/macos/biomed)

## Is biomed a virus?

The genuine biomed is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.biomed"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BiomeStreams.framework/Support/biomed`.

## Can I disable biomed?

- Probably, system processes that subscribe to system-level Biome events through its Mach services stop receiving them. We found no source that lists visible effects. (inferred)

**`launchctl disable`** (`com.apple.biomed`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does biomed do?

Apple's man page calls it the "Biome operation graph execution daemon" and points to two related processes, BiomeAgent and biomesyncd. It runs under the \_biome account, with launchd services for system Biome access and compute publishing, and entitlements that include access to protected Biome, Siri and Intelligence Platform storage.

**Starts.** On demand.

**History.** The man page is dated December 23, 2020. Eclectic Light says Biome seems to have become a separate subsystem around macOS Catalina.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 0.95 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.2 to 3.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 32, among them private user data (1), protected system storage (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.biome.access.system`, `com.apple.biome.compute.publisher.service`, `com.apple.biome.compute.source`.

<details><summary>All 32 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.access.read`

**Protected system storage**

- `com.apple.private.security.storage.Biome`
- `com.apple.private.security.storage.IntelligencePlatform`
- `com.apple.private.security.storage.SiriFeatureStore`
- `com.apple.private.security.storage.SiriInference`

**Other**

- `application-identifier`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.intelligenceplatform.IntelligencePlatformComputeService`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.sync`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.daemon-container`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.private.userprofiles.read`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.proactive.eventtracker`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.daemon-container`
- `com.apple.security.ts.mobile-keybag-access`
- `com.apple.security.ts.tmpdir`
- `com.apple.spaceattribution.private`
- `com.apple.trial.client`
- `com.apple.uservault`
- `platform-application`

</details>

## Files

- `/private/var/db/biome`: Biome data. A forensic source lists this folder for iOS, with event streams in binary SEGB files; biomed's use of it on macOS is inferred from its system role and Biome storage entitlement. ([source](https://belkasoft.com/biome-forensics-artifacts))

## launchd jobs

- `com.apple.biomed` (daemon): `/System/Library/LaunchDaemons/com.apple.biomed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Biome isn't about biometrics, but suggestions](https://eclecticlight.co/2022/06/27/biome-isnt-about-biometrics-but-suggestions/) (The Eclectic Light Company, 2022-06-27): Explains Biome, its user-level processes and its stream folders, without naming biomed.
2. [Apple Biome Forensics: Artifacts, Locations, and SEGB format](https://belkasoft.com/biome-forensics-artifacts) (Belkasoft): Covers Biome storage locations, the SEGB format and record retention for investigators, without naming biomed.
3. [biomed(8)](https://manp.gs/mac/8/biomed) (manp.gs): Apple's man page for this daemon, online.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about biomed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=biomed%3A%20&process=biomed) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22biomed%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
