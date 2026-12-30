---
name: "containermanagerd_system"
summary: "Creates, removes and manages system containers, the directories macOS keeps for application bundles handled by the app installer daemon, appinstalld."
summary_basis: documented
path: "/usr/libexec/containermanagerd_system"
kind: daemon
launchd_labels: ["com.apple.containermanagerd.system"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# containermanagerd\_system

Creates, removes and manages system containers, the directories macOS keeps for application bundles handled by the app installer daemon, appinstalld.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | App installation |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about containermanagerd\_system](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22containermanagerd_system%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=containermanagerd_system%3A%20&process=containermanagerd_system) |

## What it does

This launch daemon runs as root under launchd, provides the Mach services com.apple.containermanagerd and com.apple.containermanagerd.system, and Apple says users should not run it by hand or change its arguments. Its entitlements cover protected storage for app bundles and containers, and allow writes when disk space is low.

**History.** The man page says it was introduced in macOS 13 and first used in macOS 14.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.containermanagerd_system"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/containermanagerd_system`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.4 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 6.3 to 6.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- App installs, updates or removals through appinstalld would probably fail, because they use its containers. ([inferred](https://manp.gs/mac/8/containermanagerd_system))

## Why it gets busy

- Probably when apps are installed, updated or removed. ([inferred](https://manp.gs/mac/8/containermanagerd_system))

## What it can reach

- **Entitlements:** 10, among them protected system storage (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.containermanagerd`, `com.apple.containermanagerd.system`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.AppBundles`, `com.apple.private.security.storage.MobileContainerManager`, `com.apple.private.security.storage.ProtectedSystemContainers`, `com.apple.private.security.storage.containers`, `com.apple.rootless.datavault.metadata`

**Other:** `com.apple.private.memorystatus`, `com.apple.private.persona-proc-info`, `com.apple.private.persona-read-all`, `com.apple.private.security.appcontainer-authority`, `com.apple.private.vfs.allow-low-space-writes`

</details>

## Files

- `/private/var/containers`: Probably holds the system containers; listed in the man page. ([source](https://manp.gs/mac/8/containermanagerd_system))
- `/private/var/root/Library/ContainerManager/System`: The daemon's own directory in root's Library, listed in the man page. ([source](https://manp.gs/mac/8/containermanagerd_system))
- `/private/var/root/Library/Caches/com.apple.containermanagerd/System`: Cache directory in root's Library, listed in the man page. ([source](https://manp.gs/mac/8/containermanagerd_system))

## launchd jobs

- `com.apple.containermanagerd.system` (daemon): `/System/Library/LaunchDaemons/com.apple.containermanagerd.system.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [containermanagerd\_system(8)](https://manp.gs/mac/8/containermanagerd_system) (manp.gs): Web copy of Apple's man page, with full file list and history.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss containermanagerd\_system

Seen it use too much CPU, or know what is missing here? [Open an issue about containermanagerd\_system](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=containermanagerd_system%3A%20&process=containermanagerd_system) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22containermanagerd_system%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/containermanagerd_system.md)
