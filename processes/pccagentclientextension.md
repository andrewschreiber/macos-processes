---
name: "PCCAgentClientExtension"
summary: "Probably the Mac client for PCC Agent, the part of Apple's Private Cloud Compute that runs multi-step Apple Intelligence workflows."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/PCCAgentClientExtension.appex/Contents/MacOS/PCCAgentClientExtension"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PCCAgentClientExtension

Probably the Mac client for PCC Agent, the part of Apple's Private Cloud Compute that runs multi-step Apple Intelligence workflows.

| | |
|---|---|
| Kind | app extension |
| Runs as | \_modelmanagerd |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple Intelligence, Private Cloud Compute |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about PCCAgentClientExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PCCAgentClientExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PCCAgentClientExtension%3A%20&process=PCCAgentClientExtension) |

## What it does

It is an ExtensionKit extension with no launchd job, so another process probably starts it on demand; its entitlements also cover model inference and the model catalog. Apple's security guide says PCC Agent runs on proxy nodes and coordinates tool calls across nodes, but no source found names this extension, so the link is inferred from its name, entitlements and frameworks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cloudos.PCCAgentClientExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/PCCAgentClientExtension.appex/Contents/MacOS/PCCAgentClientExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Apple Intelligence requests that need Private Cloud Compute agent workflows; which features use it is not documented. (inferred)

## Why it gets busy

- Probably an Apple Intelligence request being sent to Private Cloud Compute or prefetched, as its entitlements cover both. (inferred)

## What it can reach

- **Entitlements:** 22. They show what it may do, not what it does.
- **Network:** Probably involved in Private Cloud Compute requests, as it holds the entitlement for them. Whether it opens connections itself or uses another process is not known.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.PerfPowerServices.data-donation`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.privatecloudcompute.bundleIdentifierOverride`, `com.apple.privatecloudcompute.prefetchRequest`, `com.apple.privatecloudcompute.requests`, `com.apple.privatecloudcompute.usage`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.springboard.opensensitiveurl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss PCCAgentClientExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about PCCAgentClientExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PCCAgentClientExtension%3A%20&process=PCCAgentClientExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PCCAgentClientExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pccagentclientextension.md)
