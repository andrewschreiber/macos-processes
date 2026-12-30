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

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Device management (MDM), Declarative device management |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about NetworkExtensionSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NetworkExtensionSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NetworkExtensionSubscriber%3A%20&process=NetworkExtensionSubscriber) |

## What it does

This XPC service in Apple's private RemoteManagement framework has entitlements for remote management subscribers and Network Extension configuration; macOS Sequoia logs show sibling subscribers, each named for one settings area, working with remotemanagementd. Apple documents macOS 27 declarative configurations for encrypted DNS, network relays and web content filter plugins, but no source found says which of them it handles.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.NetworkExtensionSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/NetworkExtensionSubscriber.xpc/Contents/MacOS/NetworkExtensionSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.3 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Declarative network settings would probably not be applied or updated. (inferred)

## What it can reach

- **Entitlements:** 3, among them Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.networkextension.configuration`

**Other:** `com.apple.application-identifier`, `com.apple.private.remotemanagement.subscriber`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss NetworkExtensionSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about NetworkExtensionSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NetworkExtensionSubscriber%3A%20&process=NetworkExtensionSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NetworkExtensionSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/networkextensionsubscriber.md)
