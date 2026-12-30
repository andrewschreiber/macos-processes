---
name: "gputoolsserviced"
summary: "Advertises services that Apple's GPU Debugger and developer tools use to capture and inspect an app's Metal graphics work."
summary_basis: documented
path: "/usr/libexec/gputoolsserviced"
kind: agent
launchd_labels: ["com.apple.gputoolsserviced"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# gputoolsserviced

Advertises services that Apple's GPU Debugger and developer tools use to capture and inspect an app's Metal graphics work.

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | Xcode Metal debugger, GPU Frame Capture in Xcode, gpucapture command line tool |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about gputoolsserviced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gputoolsserviced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gputoolsserviced%3A%20&process=gputoolsserviced) |

## What it does

Its man page calls it a user agent that takes no arguments and should not be launched by hand. When capture is enabled for a process, its GPUToolsCapture framework tries to connect once a Metal device is created, and the launchd job also advertises a separate service whose name ends in "simulator".

**History.** First appeared in macOS 14.0 and iOS 17.0, per the man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.gputoolsserviced"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/gputoolsserviced`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably GPU trace capture with gpucapture, which needs the target process to connect to this agent. ([inferred](https://keith.github.io/xcode-man-pages/gpucapture.1.html))
- Probably the parts of the Xcode Metal debugger that rely on its services. (inferred)

**Supported way to turn it off.** In Xcode: Edit Scheme \> Run \> Options \> GPU Frame Capture \> Disabled. This affects that scheme only, and Apple does not say that it stops this agent.

## Why it gets busy

- Probably a GPU capture started from Xcode or gpucapture. ([inferred](https://keith.github.io/xcode-man-pages/gpucapture.1.html))

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.
- **Mach services:** `com.apple.gputools.service`, `com.apple.gputools.service.simulator`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.launchservices.allowedlaunchenvironmentvariables`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.cs.debugger`, `com.apple.private.gputools.client`, `com.apple.private.gputoolstransportd.local`, `com.apple.private.launchservices.allowedtolaunchwithenvironmentvariables`, `com.apple.springboard.debugapplications`

</details>

## launchd jobs

- `com.apple.gputoolsserviced` (agent): `/System/Library/LaunchAgents/com.apple.gputoolsserviced.plist`

## Security history

- [CVE-2026-132542](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to cause a denial-of-service. Apple names the component GPUTools, not this process.
- [CVE-2026-132543](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: Unpacking a maliciously crafted archive may lead to unexpected app termination or arbitrary code execution. Apple names the component GPUTools, not this process.
- [CVE-2026-132544](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: Unpacking a maliciously crafted archive may lead to unexpected app termination or arbitrary code execution. Apple names the component GPUTools, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [gpucapture(1) General Commands Manual](https://keith.github.io/xcode-man-pages/gpucapture.1.html) (keith.github.io): Copy of the Xcode man page, with how processes connect and which environment variables enable capture.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss gputoolsserviced

Seen it use too much CPU, or know what is missing here? [Open an issue about gputoolsserviced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gputoolsserviced%3A%20&process=gputoolsserviced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gputoolsserviced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gputoolsserviced.md)
