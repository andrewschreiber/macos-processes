---
name: "com.apple.gpusw.ParavirtualizedGraphicsGPUTask"
summary: "Probably does GPU work on the host Mac for a macOS virtual machine, as a helper of Apple's ParavirtualizedGraphics framework."
summary_basis: inferred
path: "/System/Library/Frameworks/ParavirtualizedGraphics.framework/Versions/A/XPCServices/com.apple.gpusw.ParavirtualizedGraphicsGPUTask.xpc/Contents/MacOS/com.apple.gpusw.ParavirtualizedGraphicsGPUTask"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.gpusw.ParavirtualizedGraphicsGPUTask

Probably does GPU work on the host Mac for a macOS virtual machine, as a helper of Apple's ParavirtualizedGraphics framework.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | macOS virtual machines, Virtualization apps that use Apple's ParavirtualizedGraphics framework |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.gpusw.ParavirtualizedGraphicsGPUTask](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.gpusw.ParavirtualizedGraphicsGPUTask%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.gpusw.ParavirtualizedGraphicsGPUTask%3A%20&process=com.apple.gpusw.ParavirtualizedGraphicsGPUTask) |

## What it does

It is an XPC service inside ParavirtualizedGraphics.framework. Apple says that framework gives hardware-accelerated graphics to macOS running in a virtual machine: a driver in the guest talks to the framework on the host, which uses Metal. The service links Metal and IOSurface and carries hardened-process entitlements, so it probably keeps guest GPU work apart from the virtual machine app. Apple does not describe this service itself.

**History.** Parallels says Apple introduced the framework with macOS Big Sur 11.0; no source found dates this helper.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.gpusw.ParavirtualizedGraphicsGPUTask"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ParavirtualizedGraphics.framework/Versions/A/XPCServices/com.apple.gpusw.ParavirtualizedGraphicsGPUTask.xpc/Contents/MacOS/com.apple.gpusw.ParavirtualizedGraphicsGPUTask`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably accelerated graphics in macOS virtual machines that use this framework. ([inferred](https://developer.apple.com/documentation/paravirtualizedgraphics.md))

## Why it gets busy

- Probably graphics or Metal compute work in a running macOS virtual machine. ([inferred](https://developer.apple.com/documentation/paravirtualizedgraphics.md))

## What it can reach

- **Entitlements:** 7, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.ggdsw.GPUProcessProtectedContent`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.checked-allocations.no-tagged-receive`, `com.apple.security.hardened-process.no-guard-objects`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [gpu-passthrough-macos-vms.md](https://github.com/trycua/cua/blob/main/blog/gpu-passthrough-macos-vms.md) (github.com/trycua/cua, 2026-08-11): Tests GPU features and speed in a macOS 26 guest; does not name this process.
2. [Paravirtualized Graphics](https://developer.apple.com/documentation/paravirtualizedgraphics.md) (developer.apple.com): Apple's description of the framework and its use by a virtual machine app.
3. [QEMU apple-gfx.m](https://qemu.googlesource.com/qemu/+/e47a9e886f2df1c8aae47dae03f07d417bb73dd5/hw/display/apple-gfx.m) (qemu.googlesource.com): Source comments explain how a virtual machine app drives the framework and what a task means there.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss com.apple.gpusw.ParavirtualizedGraphicsGPUTask

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.gpusw.ParavirtualizedGraphicsGPUTask](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.gpusw.ParavirtualizedGraphicsGPUTask%3A%20&process=com.apple.gpusw.ParavirtualizedGraphicsGPUTask) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.gpusw.ParavirtualizedGraphicsGPUTask%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.gpusw.paravirtualizedgraphicsgputask.md)
