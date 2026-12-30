---
name: "UARPUpdaterServiceHID"
summary: "Probably helps macOS update the firmware of HID (human interface) accessories, the class covering keyboards, mice and trackpads."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceHID.xpc/Contents/MacOS/UARPUpdaterServiceHID"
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

# UARPUpdaterServiceHID

Probably helps macOS update the firmware of HID (human interface) accessories, the class covering keyboards, mice and trackpads.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_accessoryupdater |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UARPUpdaterServiceHID](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceHID%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceHID%3A%20&process=UARPUpdaterServiceHID) |

## What it does

This XPC service in Apple's private MobileAccessoryUpdater framework links CoreUARP and IOKit, with entitlements for accessory updating, privileged HID access and power logging. It has no launchd job, so another process probably starts it on demand; no Apple page or independent article explaining it was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UARPUpdaterServiceHID"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceHID.xpc/Contents/MacOS/UARPUpdaterServiceHID`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.7 to 1.8 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Firmware updates for accessories it handles would probably not install; which accessories is not confirmed. (inferred)

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.hid.manager.user-access-privileged`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.accessoryupdater.uarp`, `com.apple.powerlog.plxpclogger.xpc`

</details>

## Security history

- [CVE-2024-54536](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to edit NVRAM variables. Apple names the framework that contains this service, not the service itself. Apple names the component MobileAccessoryUpdater, not this process.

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

## Discuss UARPUpdaterServiceHID

Seen it use too much CPU, or know what is missing here? [Open an issue about UARPUpdaterServiceHID](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceHID%3A%20&process=UARPUpdaterServiceHID) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceHID%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uarpupdaterservicehid.md)
