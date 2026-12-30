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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/sandboxedservicerunner)

## Is SandboxedServiceRunner a virus?

The genuine SandboxedServiceRunner is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appkit.xpc.sandboxedServiceRunner"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AppKit.framework/Versions/C/XPCServices/SandboxedServiceRunner.xpc/Contents/MacOS/SandboxedServiceRunner`.

## What does SandboxedServiceRunner do?

This XPC service inside AppKit has no launchd job file, man page, or entitlements, and links only CoreFoundation and Foundation. No Apple page found explains which app or feature starts it.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SandboxedServiceRunner](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SandboxedServiceRunner%3A%20&process=SandboxedServiceRunner) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SandboxedServiceRunner%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
