---
name: "aneuserd"
summary: "Probably a helper daemon that gives other processes access to the Apple Neural Engine and has machine learning models compiled for it."
summary_basis: inferred
path: "/usr/libexec/aneuserd"
kind: daemon
launchd_labels: ["com.apple.aneuserd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# aneuserd

Probably a helper daemon that gives other processes access to the Apple Neural Engine and has machine learning models compiled for it.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_neuralengine |
| Starts | On demand |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about aneuserd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22aneuserd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=aneuserd%3A%20&process=aneuserd) |

## What it does

An independent guide calls it the per-user sibling of aned, the system daemon that brokers access to the engine, but on this system launchd runs it under the \_neuralengine account, not the logged-in user's. Its entitlements cover the Neural Engine driver, ANECompilerService, the large model compiler service and protected model cache storage; Apple provides no man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.aneuserd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/aneuserd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Probably when a machine learning model has to be compiled for the Neural Engine. (inferred)

## What it can reach

- **Entitlements:** 11, among them protected system storage (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.aneuserd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.ane_model_cache`, `com.apple.rootless.storage.triald`

**Kernel and hardware:** `com.apple.ane.iokit-user-access`, `com.apple.private.kernel.override-cpumon`

**Other:** `com.apple.ANECompilerService.allow`, `com.apple.ANELargeModelCompilerService.allow`, `com.apple.aneuserd.private.allow`, `com.apple.private.ANEStorageMaintainer.allow`, `com.apple.runningboard.process-state`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.aneuserd` (daemon): `/System/Library/LaunchDaemons/com.apple.aneuserd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss aneuserd

Seen it use too much CPU, or know what is missing here? [Open an issue about aneuserd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=aneuserd%3A%20&process=aneuserd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22aneuserd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aneuserd.md)
