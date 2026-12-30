---
name: "com.apple.dock.extra"
summary: "Dock helper that loads Dock tile plug-ins from Apple's apps, which can change an app's icon, badge or menu while closed."
summary_basis: reported
path: "/System/Library/CoreServices/Dock.app/Contents/XPCServices/com.apple.dock.extra.xpc/Contents/MacOS/com.apple.dock.extra"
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

# com.apple.dock.extra

Dock helper that loads Dock tile plug-ins from Apple's apps, which can change an app's icon, badge or menu while closed.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/com.apple.dock.extra)

## Why it gets busy

- Login, or adding an app to the Dock, when the system loads Dock tile plug-ins. ([developer.apple.com](https://developer.apple.com/documentation/appkit/nsdocktileplugin.md), documented)
- A faulty Dock tile plug-in. Its code runs inside this process, so its load or crash probably appears under this name. (inferred)

## Is com.apple.dock.extra a virus?

The genuine com.apple.dock.extra is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.dock.extra"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Dock.app/Contents/XPCServices/com.apple.dock.extra.xpc/Contents/MacOS/com.apple.dock.extra`.

## Can I disable com.apple.dock.extra?

- Dock icons, badges and menu items from Apple apps' plug-ins would probably not update while those apps are closed. (inferred)

## What does com.apple.dock.extra do?

This XPC service inside Dock.app is reserved for Apple-signed apps, a security researcher reports; Apple documents only that a system process loads Dock tile plug-ins, without naming it. Its entitlements cover calendar notification counts, unread chats and call history, probably for badges of Apple apps.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Dock, Dock icon badges, Dock menus of apps that are not running.

**History.** Until macOS Catalina, this process ran all Dock tile plug-ins, a researcher reports. Apple then created com.apple.dock.external.extra for non-Apple plug-ins. macOS Big Sur 11.4 added a check that only Apple-signed plug-ins load here.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.59 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 10, among them private user data (1), protected system storage (1), security controls (1). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.notificationCount`

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`

**Security controls**

- `com.apple.private.amfi.version-restriction`

**Other**

- `com.apple.RemoteDisplay`
- `com.apple.callhistory.pluginhelper`
- `com.apple.dock.add-item`
- `com.apple.imdpersistence.IMDPersistenceAgent-UnreadChatList`
- `com.apple.private.replicator.controller`
- `com.apple.private.responsibility.set-to-self.at-launch`
- `com.apple.private.sharing.unlock-manager`

</details>

## Security history

- [CVE-2021-30673](https://support.apple.com/en-us/HT212529), fixed in macOS Big Sur 11.4: A malicious application may be able to access a user's call history. Apple names the component Dock, not this process.

## Discussion elsewhere

1. [Accessing sensitive call data on macOS (CVE-2021-30673)](https://joshparnham.com/2023/08/accessing-sensitive-call-data-on-macos-cve-2021-30673/) (joshparnham.com, 2023-08-27): Explains the split between Apple and non-Apple plug-in processes, by the researcher credited with the CVE.
2. [Beyond the good ol' LaunchAgents - 32 - Dock Tile Plugins](https://theevilbit.github.io/beyond/beyond_0032) (theevilbit.github.io, 2023-09-29): Covers the sibling process for non-Apple plug-ins and why defenders should watch Dock tile plug-ins.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.dock.extra](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.dock.extra%3A%20&process=com.apple.dock.extra) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.dock.extra%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
