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

| | |
|---|---|
| Kind | app extension |
| Runs as | \_modelmanagerd |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about HostInferenceProviderService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22HostInferenceProviderService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=HostInferenceProviderService%3A%20&process=HostInferenceProviderService) |

## What it does

This built-in ExtensionKit extension links ModelManagerServices, RemoteServiceDiscovery and RemoteXPC, which suggests that it exchanges model requests with a service outside the local system. Which system is on the other end is not known, and no public source that we found names this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.HostInferenceProviderService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/HostInferenceProviderService.appex/Contents/MacOS/HostInferenceProviderService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.security.exception.mach-lookup.global-name`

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

## Discuss HostInferenceProviderService

Seen it use too much CPU, or know what is missing here? [Open an issue about HostInferenceProviderService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=HostInferenceProviderService%3A%20&process=HostInferenceProviderService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22HostInferenceProviderService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/hostinferenceproviderservice.md)
