---
name: "HostInferenceProviderService"
summary: "Probably links Apple's on-device model management system to an inference service over a remote connection. Apple does not document it."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/HostInferenceProviderService.appex/Contents/MacOS/HostInferenceProviderService"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# HostInferenceProviderService

Probably links Apple's on-device model management system to an inference service over a remote connection. Apple does not document it.

macOS 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as \_modelmanagerd

[Web page with charts](https://usesour.com/docs/macos/hostinferenceproviderservice)

## Is HostInferenceProviderService a virus?

The genuine HostInferenceProviderService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.HostInferenceProviderService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/HostInferenceProviderService.appex/Contents/MacOS/HostInferenceProviderService`.

## What does HostInferenceProviderService do?

This built-in ExtensionKit extension links ModelManagerServices, RemoteServiceDiscovery and RemoteXPC, which suggests that it exchanges model requests with a service outside the local system. Which system is on the other end is not known, and no public source that we found names this process.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about HostInferenceProviderService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=HostInferenceProviderService%3A%20&process=HostInferenceProviderService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22HostInferenceProviderService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
