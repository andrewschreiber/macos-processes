---
name: "iconservicesagent"
summary: "Generates the icon images macOS displays, using resources from app bundles and the system."
summary_basis: documented
path: "/System/Library/CoreServices/iconservicesagent"
kind: daemon
launchd_labels: ["com.apple.iconservices.iconservicesagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# iconservicesagent

Generates the icon images macOS displays, using resources from app bundles and the system.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/iconservicesagent)

## Why it gets busy

- An installed app defines its own document types, so the agent generates and caches icons for them. ([eclecticlight.co](https://eclecticlight.co/2019/01/30/why-doesnt-that-documents-icon-display-properly-beyond-quicklook/), reported)
- Crash loop on Intel macOS 26 virtual machines with a paravirtualized GPU: a Metal assertion aborts the agent at each icon render, and launchd delays its restart. ([github.com](https://github.com/actions/runner-images/issues/14751), reported)
- Memory use that grows between Mac restarts. One user reported this on macOS 26 and saw it return after clearing the icon cache. ([warnercrocker.com](https://warnercrocker.com/2025/10/17/more-thoughts-and-issues-with-macos-26-tahoe/), reported)
- An app keeps causing failed symbol lookups. One user traced an icon store of about 190 GB on macOS 26.6.2 to MeetingBar 4.11.6, with iconservicesd writing it. ([github.com](https://github.com/leits/MeetingBar/issues/984), reported)

## What you can do

- If the icon store keeps growing and MeetingBar is installed, quit MeetingBar and see if the growth stops. The user who reported this saw stable behavior with MeetingBar 5.0.0 RC3. **Risk:** No meeting reminders while it is closed. RC3 is a prerelease, and its developer had not confirmed that it fixes the growth. ([github.com](https://github.com/leits/MeetingBar/issues/984), reported)
- On an Intel macOS 26 VM with the Metal crash loop, load a copy of the agent's launchd plist that sets MTL\_ERROR\_MODE to nslog. One user reports that icons then render, another that it fixed hanging UI tests. **Risk:** Other rendering faults may go unnoticed, as Metal only logs errors. User workaround, not an Apple fix. ([github.com](https://github.com/actions/runner-images/issues/14751), reported)
- On a disposable Intel macOS 26 CI runner, unload and disable the per-user agent with launchctl bootout and launchctl disable, so icon requests fail quickly instead of hanging. **Risk:** Generic icons in apps. The thread does not say how long the disabled state lasts. ([github.com](https://github.com/actions/runner-images/issues/14751), reported)
- If document icons stay wrong, make a full backup before considering deleting the icon store with sudo. A 2019 article says Apple provides no tool to rebuild it. **Risk:** Potentially dangerous, per the article. If it makes things worse, you may have to reinstall macOS. ([eclecticlight.co](https://eclecticlight.co/2019/01/30/why-doesnt-that-documents-icon-display-properly-beyond-quicklook/), reported)

## Is iconservicesagent a virus?

The genuine iconservicesagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.iconservicesagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/iconservicesagent`.

## Can I disable iconservicesagent?

- With the agent disabled, file icon requests fail quickly and apps show a generic icon. ([github.com](https://github.com/actions/runner-images/issues/14751), reported)
- When the agent crash-loops, apps requesting a file icon can hang. Reports name Qt apps, Unity batch builds and UI tests. ([github.com](https://github.com/actions/runner-images/issues/14751), reported)
- An xcodebuild test run can fail if the test host requests icons at launch while launchd delays the agent's restart. ([github.com](https://github.com/actions/runner-images/issues/14773), reported)

**`launchctl disable`** (`com.apple.iconservices.iconservicesagent`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does iconservicesagent do?

launchd runs it as a per-user agent and a root daemon, both offering the Mach service com.apple.iconservices. The Eclectic Light Company describes the related iconservicesd as the main service that checks the icon cache, and macOS 26 crash reports show the agent drawing icons through RenderBox and Metal.

**Starts.** On demand.

**Connected with.** App icons, Document icons in Finder, File icons shown inside apps.

**History.** The man page is dated August 9, 2012.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 21.5 MB in 2 copies |
| CPU time, idle desktop | 0.06 s in 30 minutes, 8.28 s in the first hour after startup |
| Wakeups, idle desktop | 14 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 4, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.iconservices`.

<details><summary>All 4 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.iconservices.allow-add-store-data`
- `com.apple.security.exception.shared-preference.read-only`

</details>

## Files

- `/Library/Caches/com.apple.iconservices.store`: Main icon store, protected by permissions, with both generated document icons and system icons. ([source](https://eclecticlight.co/2019/01/30/why-doesnt-that-documents-icon-display-properly-beyond-quicklook/))
- `/private/var/folders/.../C/com.apple.iconservices`: Additional cache data. The middle of the path differs on each Mac. ([source](https://eclecticlight.co/2019/01/30/why-doesnt-that-documents-icon-display-properly-beyond-quicklook/))

## launchd jobs

- `com.apple.iconservices.iconservicesagent` (daemon): `/System/Library/LaunchDaemons/com.apple.iconservices.iconservicesagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [\[macOS 26\] iconservicesagent crash-loops on a Metal assertion; any NSWorkspace file-icon request hangs forever](https://github.com/actions/runner-images/issues/14751) (GitHub, 2026-09-18): Crash analysis for Intel macOS 26 VMs, with exact commands for two workarounds, each confirmed by other users.
2. [\[macos-26-intel\] iconservicesagent crash-loops (SIGABRT in Metal shader loader), hanging IconServices XPC clients and xcodebuild macOS test attach](https://github.com/actions/runner-images/issues/14773) (GitHub, 2026-09-22): Stall times, failed xcodebuild tests, and why purging the cache did not help. Closed as a duplicate of 14751.
3. [ci(macos): disable iconservicesagent on the macOS 26 Intel runner](https://github.com/AlbrechtL/welle.io/pull/958) (GitHub, 2026-10-16): Before and after timings for a Qt app on a CI runner with the agent disabled.
4. [Bug: MeetingBar leaks system icon rendition caches until com.apple.iconservices.store fills the disk](https://github.com/leits/MeetingBar/issues/984) (GitHub, 2026-09-30): Logs linking one app to an icon store of about 190 GB.
5. [More Thoughts and Issues With macOS 26 Tahoe](https://warnercrocker.com/2025/10/17/more-thoughts-and-issues-with-macos-26-tahoe/) (Warner Crocker, 2025-10-17): One user's account of the macOS 26 memory growth.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about iconservicesagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iconservicesagent%3A%20&process=iconservicesagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iconservicesagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
