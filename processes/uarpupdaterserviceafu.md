---
name: "UARPUpdaterServiceAFU"
summary: "Probably updates the firmware of certain accessories or hardware parts. Apple does not appear to document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceAFU.xpc/Contents/MacOS/UARPUpdaterServiceAFU"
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

# UARPUpdaterServiceAFU

Probably updates the firmware of certain accessories or hardware parts. Apple does not appear to document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_accessoryupdater |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UARPUpdaterServiceAFU](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceAFU%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceAFU%3A%20&process=UARPUpdaterServiceAFU) |

## What it does

This XPC service in Apple's private MobileAccessoryUpdater framework has no launchd job of its own and links the private AppleFirmwareUpdate and UARPUpdaterService frameworks. Its entitlements (IOKit user client access, read-only access to specific files, certain system asset types) suggest that it reads firmware assets and talks to hardware through a driver, but no source found confirms which devices it handles.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UARPUpdaterServiceAFU"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceAFU.xpc/Contents/MacOS/UARPUpdaterServiceAFU`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 4.7 to 4.9 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7, among them credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.afu.userclientaccess`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.assets.accessible-asset-types`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.ts.system-info`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss UARPUpdaterServiceAFU

Seen it use too much CPU, or know what is missing here? [Open an issue about UARPUpdaterServiceAFU](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceAFU%3A%20&process=UARPUpdaterServiceAFU) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceAFU%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uarpupdaterserviceafu.md)
