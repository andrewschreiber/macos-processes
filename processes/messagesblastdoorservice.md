---
name: "MessagesBlastDoorService"
summary: "Part of Apple's BlastDoor protection: opens and checks untrusted incoming iMessage content in a tight sandbox before macOS handles it."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/MessagesBlastDoorSupport.framework/Versions/A/XPCServices/MessagesBlastDoorService.xpc/Contents/MacOS/MessagesBlastDoorService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MessagesBlastDoorService

Part of Apple's BlastDoor protection: opens and checks untrusted incoming iMessage content in a tight sandbox before macOS handles it.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/messagesblastdoorservice)

## Why is MessagesBlastDoorService using so much CPU?

- Probably incoming messages, attachment details and link previews. ([projectzero.google](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html), inferred)
- Some macOS Monterey users reported lasting high CPU and energy use, with no confirmed cause. ([forums.macrumors.com](https://forums.macrumors.com/threads/m1-air-messagesblastdoorservice-high-cpu-energy-usage.2322301/), reported, not rechecked)
- A macOS Monterey 12.5 user reported very high memory use, with no confirmed cause. ([discussions.apple.com](https://web.archive.org/web/20261116222452/https://discussions.apple.com/thread/254113239), reported, not rechecked)

## What you can do

- If it keeps using a lot of CPU or memory, quit Messages, which one user said was the only way to make the process go away. **Risk:** Messages stays closed until reopened. One user's workaround, not a confirmed fix. ([discussions.apple.com](https://web.archive.org/web/20261116201738/https://discussions.apple.com/thread/253929352), reported, not rechecked)

## Is MessagesBlastDoorService a virus?

The genuine MessagesBlastDoorService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MessagesBlastDoorService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MessagesBlastDoorSupport.framework/Versions/A/XPCServices/MessagesBlastDoorService.xpc/Contents/MacOS/MessagesBlastDoorService`.

## Can I disable MessagesBlastDoorService?

- New iMessages, attachments or link previews may fail to appear. ([projectzero.google](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html), inferred)

## What does MessagesBlastDoorService do?

Apple says BlastDoor isolates, parses, transcodes and validates untrusted data from Messages, Apple Identity Services and other sources, to help stop attacks that need no user action. The service is mostly Swift, with some parsing in older Objective-C and C, and its entitlements on macOS 27.3 turn on hardened process protections and disable PDF handling in Core Graphics.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Messages, iMessage, Link previews in Messages.

**History.** Apple says BlastDoor is included in macOS 11, iOS 14 and later. Google Project Zero described it publicly in January 2021 and found that launchd doubled the restart wait after each crash, slowing repeated attacks.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 20, among them protected system storage (1). They show what it may do, not what it does.
- **Network:** Its sandbox denied outbound network access when Google Project Zero examined it on macOS 11.1. It received message data from imagent over XPC. This was not rechecked on macOS 27.

<details><summary>All 20 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.PassKit`

**Other**

- `com.apple.coreaudio.LoadDecodersInProcess`
- `com.apple.coreaudio.allow-amr-decode`
- `com.apple.coregraphics.disableinmemoryfonts`
- `com.apple.coregraphics.disablepdf`
- `com.apple.developer.hardened-process`
- `com.apple.developer.hardened-process.hardened-heap`
- `com.apple.developer.web-browser-engine.restrict.notifyd`
- `com.apple.pac.shared_region_id`
- `com.apple.posterboardservices.disallowArchivingAppleArchive`
- `com.apple.private.darwin-notification.introspect`
- `com.apple.private.disable-log-mach-ports`
- `com.apple.private.pac.exception`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.enable-state-flags`
- `com.apple.private.security.message-filter`
- `com.apple.private.security.mutable-state-flags`
- `com.apple.security.hardened-process.containment.ipc`
- `com.apple.security.hardened-process.containment.vm.cow-defeatured`
- `com.apple.security.script-restrictions`

</details>

## Security history

- [CVE-2023-41064](https://support.apple.com/en-ca/106362), fixed in macOS Ventura 13.5.2: Processing a maliciously crafted image may lead to arbitrary code execution. Apple is aware of a report that this issue may have been actively exploited. Apple names the component ImageIO, not this process.

## Discussion elsewhere

1. [Forensic appendix: Pegasus zero-click exploit threatens journalists in India](https://securitylab.amnesty.org/latest/2023/12/pegasus-zero-click-exploit-threatens-journalists-in-india/) (Amnesty International Security Lab, 2023-12): For defenders: how repeated crashes of this service were evidence of an iPhone attack.
2. [A Look at iMessage in iOS 14](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html) (Google Project Zero, 2021-01): Detailed study of the service, its data flow, sandbox and crash throttling, mostly on macOS 11.1.
3. [Triple Threat: NSO Group's Pegasus Spyware Returns in 2022 with a Trio of iOS 15 and iOS 16 Zero-Click Exploit Chains](https://citizenlab.ca/research/nso-groups-pegasus-spyware-returns-in-2022/) (The Citizen Lab): Links crashes of this process to iPhone attacks and covers what Lockdown Mode did.
4. [M1 Air MessagesBlastDoorService High CPU/Energy Usage](https://forums.macrumors.com/threads/m1-air-messagesblastdoorservice-high-cpu-energy-usage.2322301/) (MacRumors Forums): Mac users compare high CPU and energy use on Monterey and workarounds they tried.
5. [BlastDoor for Messages and IDS](https://support.apple.com/guide/security/blastdoor-for-messages-and-ids-secd3c881cee/web) (Apple Platform Security, 2024-05-07): Apple's explanation, including separate BlastDoor instances for known and unknown senders.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about MessagesBlastDoorService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MessagesBlastDoorService%3A%20&process=MessagesBlastDoorService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MessagesBlastDoorService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
