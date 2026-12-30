---
name: "mdbulkimport"
summary: "Probably imports file metadata into the Spotlight index in large batches. Apple does not document it; no detailed independent analysis was found."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdbulkimport"
kind: agent
launchd_labels: ["com.apple.metadata.mdbulkimport"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mdbulkimport

Probably imports file metadata into the Spotlight index in large batches. Apple does not document it; no detailed independent analysis was found.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mdbulkimport)

## Why is mdbulkimport using so much CPU?

- Cause not known; one user in 2021 described constant heavy CPU and disk use from mdworker, mdworker\_shared and mdbulkimport. ([forum.loopypro.com](https://forum.loopypro.com/discussion/42841/random-macos-questions-from-a-windows-user/p11), reported)
- Probably many files needing indexing at once, such as a large folder just copied to the Mac. (inferred)

## What you can do

- If one folder with many changing files seems to cause the load, add it in System Settings \> Spotlight \> Search Privacy. Apple documents the setting. Its effect on this process is an inference. **Risk:** Spotlight no longer finds items in that folder. Apple warns that excluding some files and folders may stop notices about some app updates. ([support.apple.com](https://support.apple.com/guide/mac-help/mchl1bb43b84/mac), inferred)
- For importer developers: if Spotlight still uses an old copy of a rebuilt importer, the Foxglove README ends mdbulkimport, mds, mdworker, mdworker\_shared and corespotlightd together. **Risk:** Needs administrator rights and may interrupt indexing in progress; the README gives it as a testing step, not a cure for high load. ([github.com](https://github.com/foxglove/MCAPSpotlightImporter), reported)

## Is mdbulkimport a virus?

The genuine mdbulkimport is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdbulkimport"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdbulkimport`.

## Can I disable mdbulkimport?

- Probably some files would be missing from Spotlight results or appear late; no source confirms which. (inferred)

## What does mdbulkimport do?

This Apple program in the Metadata framework is run by launchd as a per-user agent and links SpotlightServerKit, CoreSpotlight and SpotlightKnowledge. Third-party developers of Spotlight importers list it with mds, mdworker and corespotlightd, but none of the pages opened explains how they split the work.

**Starts.** On demand.

**Connected with.** Spotlight search.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11.6 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 1.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.metadata.mdbulkimport`.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.backgroundtaskmanagement.manage`
- `com.apple.security.hardened-process.vfs.resolve-flags`

</details>

## launchd jobs

- `com.apple.metadata.mdbulkimport` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.metadata.mdbulkimport.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about mdbulkimport](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdbulkimport%3A%20&process=mdbulkimport) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdbulkimport%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
