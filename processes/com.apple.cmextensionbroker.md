---
name: "com.apple.CMExtensionBroker"
summary: "Probably helps Core Media find or connect to extensions running outside the app using them. No public source describes it."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreMedia.framework/Versions/A/XPCServices/com.apple.CMExtensionBroker.xpc/Contents/MacOS/com.apple.CMExtensionBroker"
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

# com.apple.CMExtensionBroker

Probably helps Core Media find or connect to extensions running outside the app using them. No public source describes it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about com.apple.CMExtensionBroker](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CMExtensionBroker%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CMExtensionBroker%3A%20&process=com.apple.CMExtensionBroker) |

## What it does

This XPC service inside Apple's CoreMedia framework has one private entitlement, com.apple.private.coremedia.extensionbroker, and uses ExtensionFoundation, Apple's app extension framework, which suggests a go-between. Which extensions it handles is not confirmed; third-party format readers and video decoders (Media Extensions) are one possibility.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CMExtensionBroker"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreMedia.framework/Versions/A/XPCServices/com.apple.CMExtensionBroker.xpc/Contents/MacOS/com.apple.CMExtensionBroker`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.coremedia.extensionbroker`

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

## Discuss com.apple.CMExtensionBroker

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.CMExtensionBroker](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CMExtensionBroker%3A%20&process=com.apple.CMExtensionBroker) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CMExtensionBroker%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.cmextensionbroker.md)
