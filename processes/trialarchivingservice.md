---
name: "TrialArchivingService"
summary: "Unpacks archives for Trial, which Apple appears to use to deliver updated machine learning models and experiments to Macs."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/TrialServer.framework/Versions/A/XPCServices/TrialArchivingService.xpc/Contents/MacOS/TrialArchivingService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TrialArchivingService

Unpacks archives for Trial, which Apple appears to use to deliver updated machine learning models and experiments to Macs.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Siri, Photos image analysis and recognition |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about TrialArchivingService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TrialArchivingService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TrialArchivingService%3A%20&process=TrialArchivingService) |

## What it does

This XPC service in the private TrialServer framework has no launchd job of its own and is started by other software on request. Trial's main background service is triald, and we found no public Apple description of this helper.

**History.** Trial frameworks appeared in macOS 11 Big Sur. A security researcher reports that since macOS 13.3 this service refuses clients lacking a required entitlement.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.trial.TrialArchivingService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/TrialServer.framework/Versions/A/XPCServices/TrialArchivingService.xpc/Contents/MacOS/TrialArchivingService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB in 2 copies |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Trial probably could not unpack downloads, so features relying on it may keep older models or settings. (inferred)

## Why it gets busy

- After the Trial folder in the user Library was deleted, one user saw triald and a trial archiving process get busy within a day or two, until it was rebuilt. ([reported](https://web.archive.org/web/20261116201616/https://discussions.apple.com/thread/253760894), not rechecked)
- Probably when Trial has downloaded packed model or experiment files to extract. (inferred)

**Normal or not?** Eclectic Light reported in 2022 that intense maintenance by Trial as a whole, not this helper alone, normally occurs when the user is not present.

## What you can do

- If the Trial folder fills your backups, exclude ~/Library/Trial from Time Machine. **Risk:** The folder is not backed up; CPU use and its size on the Mac stay the same. ([reported](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/))

## What it can reach

- **Entitlements:** 13, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.triald`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.geoservices.experiments.bucket-id.read`, `com.apple.private.modelPurgeInAllPartitions.allow`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.tmpdir`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Trial`: Trial's data folder, with NamespaceDescriptors, Treatments and a database. One Mac showed 1.47 GB in 148,618 items, but many may be symbolic links. ([source](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/))
- `~/Library/Trial/v6/trialdb.db`: Trial's SQLite database, as seen in 2022; the version folder may differ on current macOS. ([source](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/))

## Security history

- [CVE-2023-27944](https://support.apple.com/en-us/HT213670), fixed in macOS Ventura 13.3: An app may be able to break out of its sandbox. Apple names the component XPC, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What is triald and why is it taking so much disk space?](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/) (The Eclectic Light Company, 2022-03-31): Maps Trial's parts, including this service, and examines disk use and log activity.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss TrialArchivingService

Seen it use too much CPU, or know what is missing here? [Open an issue about TrialArchivingService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TrialArchivingService%3A%20&process=TrialArchivingService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TrialArchivingService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/trialarchivingservice.md)
