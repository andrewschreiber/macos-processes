---
name: "FPCKService"
summary: "Checks files in iCloud Drive and other cloud folders against File Provider's records and can repair mismatches."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/FileProviderDaemon.framework/XPCServices/FPCKService.xpc/Contents/MacOS/FPCKService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FPCKService

Checks files in iCloud Drive and other cloud folders against File Provider's records and can repair mismatches.

macOS 14, 15, 26, 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/fpckservice)

## Why it gets busy

- The scheduled job com.apple.FileProvider.maintenance.fpck-repair lists fileproviderd and FPCKService. One guide found it set to run at most once a day, only on external power (macOS 27.0.1). ([ribbonmac.com](https://www.ribbonmac.com/guides/fileproviderd-mac), reported)
- A person or app runs fileproviderctl check or fileproviderctl repair. ([eclecticlight.co](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/), reported)
- Probably a very large number of files in cloud folders. One user's check covered 159,988 files. ([flohgro.com](https://flohgro.com/blog/fixing-fileproviderd-on-macos-tahoe/), inferred)

**Normal or not?** A few failed files do not prove a sync fault: The Eclectic Light Company saw 23 of 17,470 fail on an iCloud Drive with no apparent problems, and 19 after a repair.

## What you can do

- Run "fileproviderctl check -v -o \[outputFilePath\]" in Terminal to report files with broken invariants. **Risk:** Hard to interpret; checks can end with FPCKDomain error 65, and healthy setups can show failures. ([eclecticlight.co](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/), reported)
- If the check shows failures and sync is misbehaving, run "fileproviderctl repair -v -o \[outputFilePath\]", then check again. **Risk:** Changes File Provider's state, so back up first. In the published test it claimed to fix only 4 of 23 failing files. ([eclecticlight.co](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/), reported)
- If fileproviderd trouble returns after a repair, one user fixed it by turning iCloud Drive off and on, then signing out of iCloud and back in. **Risk:** Confirm that files are uploaded first. Everything syncs again with high CPU use, and the user got duplicated contacts and calendars. ([flohgro.com](https://flohgro.com/blog/fixing-fileproviderd-on-macos-tahoe/), reported)

## Is FPCKService a virus?

The genuine FPCKService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.FileProviderDaemon.FPCKService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FileProviderDaemon.framework/XPCServices/FPCKService.xpc/Contents/MacOS/FPCKService`.

## Can I disable FPCKService?

- Probably scheduled and manual File Provider checks and repairs. Mismatches could then stay unnoticed. (inferred)

## What does FPCKService do?

It is an XPC service inside Apple's private FileProviderDaemon framework, and a log examined by The Eclectic Light Company showed fileproviderd launching FPCK during a check. The Eclectic Light Company compares FPCK to fsck, the disk checking tool.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** iCloud Drive, Third-party cloud storage that uses File Provider, Cloud locations in Finder, fileproviderctl check and repair commands.

**History.** fileproviderctl already had the check and repair commands in macOS 14.3.1. macOS 14.4 added an option to run the check in an XPC service or in the daemon, the default.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFileProviderDomain`, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`.
- **Entitlements:** 15, among them private user data (1), protected system storage (1). They show what it may do, not what it does.

<details><summary>All 15 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.FileProvider`

**Other**

- `application-identifier`
- `com.apple.apfs.spec_telemetry`
- `com.apple.application-identifier`
- `com.apple.private.rtcreportingd`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.vfs.authorized-access`
- `com.apple.private.vfs.dataless-manipulation`
- `com.apple.private.vfs.support-long-paths`
- `com.apple.proactive.eventtracker`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.sysctl.read-write`
- `com.apple.trial.client`
- `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [\[Bug\] Cleanup appears to corrupt iCloud Drive File Provider metadata and causes severe Finder copy delays](https://github.com/momenbasel/PureMac/issues/142) (GitHub, 2026-07-27): Bug report with FPCK results before and after a repair; it suspects a cleanup app of corrupting File Provider metadata.
2. [iCloud Drive, File Provider and FPCK](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/) (The Eclectic Light Company, 2026-12-04): Tests check and repair on a working iCloud Drive and reads the log during FPCK.
3. [Fixing fileproviderd on macOS Tahoe](https://flohgro.com/blog/fixing-fileproviderd-on-macos-tahoe/) (FlohGro, 2026-02-11): One user's path from failed checks to a working fix, with side effects.
4. [What Is fileproviderd on Mac? The Cloud Storage Daemon](https://www.ribbonmac.com/guides/fileproviderd-mac) (Ribbon, 2026-11-15): Shows the scheduled job's interval and power condition.
5. [fileproviderctl Changes in macOS 14.4](https://ivahorn.dev/fileproviderctl-changes-macos-14.4/) (ivahorn.dev, 2024-03-11): Compares fileproviderctl help text before and after macOS 14.4, including FPCK options.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about FPCKService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FPCKService%3A%20&process=FPCKService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FPCKService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
