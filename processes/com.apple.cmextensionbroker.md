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

macOS 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/com.apple.cmextensionbroker)

## Is com.apple.CMExtensionBroker a virus?

The genuine com.apple.CMExtensionBroker is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CMExtensionBroker"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreMedia.framework/Versions/A/XPCServices/com.apple.CMExtensionBroker.xpc/Contents/MacOS/com.apple.CMExtensionBroker`.

## What does com.apple.CMExtensionBroker do?

This XPC service inside Apple's CoreMedia framework has one private entitlement, com.apple.private.coremedia.extensionbroker, and uses ExtensionFoundation, Apple's app extension framework, which suggests a go-between. Which extensions it handles is not confirmed; third-party format readers and video decoders (Media Extensions) are one possibility.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.coremedia.extensionbroker`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.CMExtensionBroker](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CMExtensionBroker%3A%20&process=com.apple.CMExtensionBroker) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CMExtensionBroker%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
