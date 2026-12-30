---
name: "SandboxedServiceRunner"
summary: "Probably a helper that AppKit, the Mac app interface framework, uses to run unidentified service work in a separate process."
summary_basis: inferred
path: "/System/Library/Frameworks/AppKit.framework/Versions/C/XPCServices/SandboxedServiceRunner.xpc/Contents/MacOS/SandboxedServiceRunner"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SandboxedServiceRunner

Probably a helper that AppKit, the Mac app interface framework, uses to run unidentified service work in a separate process.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about SandboxedServiceRunner](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SandboxedServiceRunner%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SandboxedServiceRunner%3A%20&process=SandboxedServiceRunner) |

## What it does

This XPC service inside AppKit has no launchd job file, man page, or entitlements, and links only CoreFoundation and Foundation. No Apple page found explains which app or feature starts it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appkit.xpc.sandboxedServiceRunner"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AppKit.framework/Versions/C/XPCServices/SandboxedServiceRunner.xpc/Contents/MacOS/SandboxedServiceRunner`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.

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

## Discuss SandboxedServiceRunner

Seen it use too much CPU, or know what is missing here? [Open an issue about SandboxedServiceRunner](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SandboxedServiceRunner%3A%20&process=SandboxedServiceRunner) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SandboxedServiceRunner%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sandboxedservicerunner.md)
