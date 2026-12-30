---
name: "timemachinehelper"
summary: "Helper for Apple's Time Machine Diagnostic Extension, a system component not meant to be run on its own."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/DiagnosticExtensions.framework/PlugIns/osx-timemachine.appex/Contents/XPCServices/timemachinehelper"
kind: daemon
launchd_labels: ["com.apple.diagnosticextensions.osx.timemachine.helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# timemachinehelper

Helper for Apple's Time Machine Diagnostic Extension, a system component not meant to be run on its own.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/timemachinehelper)

## Why it gets busy

- Probably while a Time Machine diagnostic report is being collected: tmdiagnose, which it reportedly ran, gathers a spindump, process samples, file system activity, logs, and disk and backup details. ([unix.com](https://www.unix.com/man-page/osx/8/tmdiagnose), inferred)

## Is timemachinehelper a virus?

The genuine timemachinehelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.timemachinehelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DiagnosticExtensions.framework/PlugIns/osx-timemachine.appex/Contents/XPCServices/timemachinehelper`.

## Can I disable timemachinehelper?

- Probably Time Machine diagnostics collection through this extension; no source found says backups themselves depend on it. (inferred)

## What does timemachinehelper do?

This XPC service in the osx-timemachine plug-in of Apple's private DiagnosticExtensions framework is run as root by a launchd daemon job and offers one Mach service. Security research from 2019 reported that in macOS 10.14.3 and earlier it ran tmdiagnose as root and copied the report to a folder chosen by the caller; no source found confirms this in macOS 27.

**Starts.** On demand.

**Connected with.** Time Machine, Time Machine diagnostic reports (tmdiagnose).

**History.** Its man page is dated August 13, 2018. In 2019, macOS Mojave 10.14.4 fixed two flaws that a security researcher tied to this helper and tmdiagnose.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.diagnosticextensions.osx.timemachine.helper`.

## launchd jobs

- `com.apple.diagnosticextensions.osx.timemachine.helper` (daemon): `/System/Library/LaunchDaemons/com.apple.diagnosticextensions.osx.timemachine.helper.plist`

## Security history

- [CVE-2019-8513](https://support.apple.com/en-us/103767), fixed in macOS Mojave 10.14.4: A local user may be able to execute arbitrary shell commands. Apple names the component Time Machine, not this process.
- [CVE-2019-8530](https://support.apple.com/en-us/103767), fixed in macOS Mojave 10.14.4: A malicious application may be able to overwrite arbitrary files. Apple names the component XPC, not this process.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about timemachinehelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=timemachinehelper%3A%20&process=timemachinehelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22timemachinehelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
