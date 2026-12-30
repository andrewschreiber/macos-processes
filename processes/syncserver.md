---
name: "SyncServer"
summary: "Runs the engine of Apple's old Sync Services framework, merging records such as contacts and calendars between apps and devices."
summary_basis: documented
path: "/System/Library/Frameworks/SyncServices.framework/Versions/Current/Resources/SyncServer.app/Contents/MacOS/SyncServer"
kind: agent
launchd_labels: ["com.apple.syncservices.SyncServer"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SyncServer

Runs the engine of Apple's old Sync Services framework, merging records such as contacts and calendars between apps and devices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Contacts and calendar sync with an iPhone or iPad in Finder, iTunes device sync on older macOS, iSync and MobileMe on old Mac OS X, Third-party apps built on Sync Services |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about SyncServer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SyncServer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SyncServer%3A%20&process=SyncServer) |

## What it does

Apple's archived guide describes one engine and one truth database per user account, which only the engine opens directly; it resolves most conflicts. The guide does not name SyncServer, but the program sits inside the SyncServices framework and its launchd job offers the matching Mach service.

**History.** Apple's guide covers Sync Services for Mac OS X 10.4 and later. Apple deprecated it in Mac OS X 10.7 in 2011 and pointed developers to iCloud. Old guides use a resetsync.pl script inside the framework. A user on macOS 12 reported that the script is gone.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.syncserver"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/SyncServices.framework/Versions/Current/Resources/SyncServer.app/Contents/MacOS/SyncServer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably data exchange between apps and tools that use Sync Services, because clients are meant to sync only through the engine. ([inferred](https://developer.apple.com/library/ios/DOCUMENTATION/Cocoa/Conceptual/SyncServices/Articles/SyncOverview.html))
- Probably contacts and calendar sync between Finder and an iPhone or iPad. A user on macOS 12 posted SyncServer log lines while this was failing. ([inferred](https://web.archive.org/web/20261120103030/https://discussions.apple.com/thread/256172904), not rechecked)

**Supported way to turn it off.** Finder \> your device \> Info: clear \\"Sync contacts onto \[device name\]\\" and \\"Sync calendars onto \[device name\]\\", then click Apply. Apple does not say that this stops SyncServer.

## Why it gets busy

- An app or device starts a sync, and the engine merges the changes. ([documented](https://developer.apple.com/library/ios/DOCUMENTATION/Cocoa/Conceptual/SyncServices/Articles/SyncOverview.html))
- Trouble with the SyncServices folder on old Mac OS X. In 2008, Macworld named resetting it as a solution for high CPU use. ([reported](https://www.macworld.com/article/135524/2008/09/cpuoverloads1.html))

## What you can do

- If contacts or calendars sync wrongly to an iPhone by cable or Wi-Fi: select the device in Finder, click Info, select Replace Contacts or Replace Calendars under Advanced, then click Apply. **Risk:** Replaces the device's contacts or calendars with the Mac's copy; entries only on the device can be lost. Apple does not tie this step to SyncServer by name. ([inferred](https://support.apple.com/en-lamr/guide/mac-help/mchlf24d4e49/15.0/mac/15.0))
- For repeated "SyncServer quit unexpectedly" messages: one user on macOS 10.14.6 reinstalled the same macOS version, and the messages stopped. **Risk:** One report from 2020, with no cause given. Make a backup first, though the thread does not mention one. ([reported](https://talk.tidbits.com/t/syncserver-quit-unexpectedly/11313))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.syncservices.SyncServer`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.allow-weak-reply-port`, `com.apple.security.application-groups`

</details>

## Files

- `~/Library/Application Support/SyncServices`: Sync Services data folder on old Mac OS X, as of 2008. Macworld warns not to simply delete it. Its use on current macOS is not confirmed. ([source](https://www.macworld.com/article/135524/2008/09/cpuoverloads1.html))

## launchd jobs

- `com.apple.syncservices.SyncServer` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.syncservices.SyncServer.plist`

## Security history

- [CVE-2024-54549](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to access user-sensitive data. Apple names the component Sync Services, not this process.
- [CVE-2024-27847](https://support.apple.com/en-us/120903), fixed in macOS Sonoma 14.5: An app may be able to bypass Privacy preferences. Apple names the component Sync Services, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SyncServer quit unexpectedly](https://talk.tidbits.com/t/syncserver-quit-unexpectedly/11313) (talk.tidbits.com, 2020-03-11): One Mojave user saw this crash at nearly every wake until a macOS reinstall.
2. [Sync Services Programming Guide: Sync Services Overview](https://developer.apple.com/library/ios/DOCUMENTATION/Cocoa/Conceptual/SyncServices/Articles/SyncOverview.html) (developer.apple.com, 2011-07-06): Apple's archived overview of the engine, sync modes, snapshots and conflict handling.
3. [syncserver lagging, itunes not syncing contacts with iphone](https://macosx.com/threads/syncserver-lagging-itunes-not-syncing-contacts-with-iphone.309240/) (macosx.com, 2009-07-21): Shows the timeout error from a failed reset, with no fix.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss SyncServer

Seen it use too much CPU, or know what is missing here? [Open an issue about SyncServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SyncServer%3A%20&process=SyncServer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SyncServer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/syncserver.md)
