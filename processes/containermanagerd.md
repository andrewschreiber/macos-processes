---
name: "containermanagerd"
summary: "Creates, removes and manages containers, the private data folders of sandboxed macOS apps and their plug-ins."
summary_basis: documented
path: "/usr/libexec/containermanagerd"
kind: agent
launchd_labels: ["com.apple.containermanagerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# containermanagerd

Creates, removes and manages containers, the private data folders of sandboxed macOS apps and their plug-ins.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Sandboxed apps, App plug-ins and extensions, App groups that share data, The Containers and Group Containers folders in the user Library |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about containermanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22containermanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=containermanagerd%3A%20&process=containermanagerd) |

## What it does

Apple's man page says it works with the sandbox and secinitd, should not be run by hand, and that changing its arguments is unsupported. On this system a launchd agent runs it as the logged-in user, and the man page also lists a LaunchDaemon job file.

**History.** Apple's man page says it was first introduced in macOS 11.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.containermanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/containermanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.3 MB in 2 copies |
| CPU time, idle desktop | 0.01 s in 30 minutes, 1.63 s in the first hour after startup |
| Wakeups, idle desktop | 3 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the creation of containers for sandboxed apps and plug-ins. Apps that need a new container may then fail to start correctly. (inferred)

## Why it gets busy

- Probably the first launch of a sandboxed app, when macOS creates its container. ([inferred](https://eclecticlight.co/2024/08/05/what-are-all-those-containers/))

## What it can reach

- **Entitlements:** 22, among them protected system storage (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.containermanagerd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.AppBundles`, `com.apple.private.security.storage.DaemonContainers`, `com.apple.private.security.storage.Mail`, `com.apple.private.security.storage.MobileContainerManager`, `com.apple.private.security.storage.containers`, `com.apple.private.security.storage.locationd`, `com.apple.rootless.datavault.metadata`

**Other:** `com.apple.mkb.usersession.info`, `com.apple.private.MobileContainerManager.proxy`, `com.apple.private.MobileContainerManager.repair`, `com.apple.private.container.debug`, `com.apple.private.memorystatus`, `com.apple.private.persona-proc-info`, `com.apple.private.persona-read-all`, `com.apple.private.security.appcontainer-authority`, `com.apple.private.vfs.allow-low-space-writes`, `com.apple.runningboard.terminateprocess`, `com.apple.security.enterprise-volume-access`, `com.apple.usermanagerd.persona.fetch`, `com.apple.usermanagerd.persona.fetchbundle`, `com.apple.usermanagerd.persona.grantSandboxExtension`, `com.apple.usermanagerd.persona.observer`

</details>

## Files

- `~/Library/Containers`: App containers, each with a Data folder and a .com.apple.containermanagerd.metadata.plist configuration file. Deleting one can destroy documents saved in it. ([source](https://eclecticlight.co/2024/08/05/what-are-all-those-containers/))
- `~/Library/Group Containers`: Listed in the man page. ([source](https://keith.github.io/xcode-man-pages/containermanagerd.8.html))
- `~/Library/ContainerManager`: Listed in the man page, which does not say what it holds.
- `~/Library/Daemon Containers`: Listed in the man page, which does not say what it holds.

## launchd jobs

- `com.apple.containermanagerd` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.containermanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What are all those Containers?](https://eclecticlight.co/2024/08/05/what-are-all-those-containers/) (The Eclectic Light Company, 2024-08-05): Explains what containers hold, how Sonoma and Sequoia protect them, and why manual removal can lose data.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss containermanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about containermanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=containermanagerd%3A%20&process=containermanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22containermanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/containermanagerd.md)
