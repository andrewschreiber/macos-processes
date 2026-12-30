---
name: "NetworkExtensionSubscriber"
summary: "Probably applies network settings, such as VPN, DNS, relay or content filters, sent to managed Macs through declarative device management."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/NetworkExtensionSubscriber.xpc/Contents/MacOS/NetworkExtensionSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NetworkExtensionSubscriber

Probably applies network settings, such as VPN, DNS, relay or content filters, sent to managed Macs through declarative device management.

macOS 27 · Macs and VMs · XPC service, runs as \_rmd or logged-in user

[Web page with charts](https://usesour.com/docs/macos/networkextensionsubscriber)

## Is NetworkExtensionSubscriber a virus?

The genuine NetworkExtensionSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.NetworkExtensionSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/NetworkExtensionSubscriber.xpc/Contents/MacOS/NetworkExtensionSubscriber`.

## Can I disable NetworkExtensionSubscriber?

- Declarative network settings would probably not be applied or updated. (inferred)

## What does NetworkExtensionSubscriber do?

This XPC service in Apple's private RemoteManagement framework has entitlements for remote management subscribers and Network Extension configuration; macOS Sequoia logs show sibling subscribers, each named for one settings area, working with remotemanagementd. Apple documents macOS 27 declarative configurations for encrypted DNS, network relays and web content filter plugins, but no source found says which of them it handles.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Device management (MDM), Declarative device management.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.3 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 3, among them Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Network and iCloud**

- `com.apple.private.networkextension.configuration`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.remotemanagement.subscriber`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about NetworkExtensionSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NetworkExtensionSubscriber%3A%20&process=NetworkExtensionSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NetworkExtensionSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
