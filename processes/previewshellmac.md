---
name: "PreviewShellMac"
summary: "The macOS agent for Xcode Previews, which shows live previews of an app's interface while a developer edits code."
summary_basis: documented
path: "/System/Library/CoreServices/PreviewShellMac.app/Contents/MacOS/PreviewShellMac"
kind: agent
launchd_labels: ["com.apple.dt.previewsviewservice"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PreviewShellMac

The macOS agent for Xcode Previews, which shows live previews of an app's interface while a developer edits code.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/previewshellmac)

## Why it gets busy

- One developer saw it hold more than 10 GB of memory, even after quitting Xcode, with no confirmed cause. ([x.com](https://x.com/tualatrix/status/1919600701380145654), reported, not rechecked)
- Probably while Xcode shows or refreshes a preview. (inferred)

## Is PreviewShellMac a virus?

The genuine PreviewShellMac is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.PreviewShellMac"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PreviewShellMac.app/Contents/MacOS/PreviewShellMac`.

## Can I disable PreviewShellMac?

- Xcode Previews would probably fail to load, at least those that run on the Mac. (inferred)

## What does PreviewShellMac do?

Part of macOS, not the Xcode app bundle, it is run by launchd as the logged-in user under the job com.apple.dt.previewsviewservice; Apple's man page says it has no configuration options and users should not run it manually. Its entitlements let it launch and terminate other processes, so it probably manages preview hosts, and its widget-related ones (chronoservices, chrono-extension-host) suggest it also handles widget previews.

**Starts.** On demand.

**Connected with.** Xcode Previews, SwiftUI previews in the Xcode canvas.

**History.** Apple's man page is dated January 6, 2021.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27. In 13, 14, 15 at `/System/Library/PrivateFrameworks/PreviewsOSSupport.framework/Versions/A/XPCServices/PreviewShellMac.xpc/Contents/MacOS/PreviewShellMac`
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 19. They show what it may do, not what it does.
- **Mach services:** `com.apple.preview-shell-mac.host-agent-pipe-services`, `com.apple.preview-shell-mac.host-shell-pipe-services`, `com.apple.preview-shell-mac.shell-agent-pipe-services`, `com.apple.preview-shell-mac.system-services`.

<details><summary>All 19 entitlements</summary>

**Other**

- `com.apple.QuartzCore.global-capture`
- `com.apple.chronoservices`
- `com.apple.dt.previewsd.allowed`
- `com.apple.osanalytics.canusediagnosticmonitor`
- `com.apple.private.chrono-extension-host`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.oop-jit.loader`
- `com.apple.private.responsibility.set-to-other`
- `com.apple.private.viewbridge.preview`
- `com.apple.runningboard.assertions.chronod`
- `com.apple.runningboard.assertions.frontboard`
- `com.apple.runningboard.assertions.xcodepreviews`
- `com.apple.runningboard.hereditarygrantoriginator`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.primitiveattribute`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.runningboard.trustedtarget`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.dt.previewsviewservice` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.dt.previewsviewservice.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Post by 图拉鼎 (tualatrix) on PreviewShellMac memory use](https://x.com/tualatrix/status/1919600701380145654) (X, 2025): First-hand report, in Chinese, of the high memory use.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about PreviewShellMac](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PreviewShellMac%3A%20&process=PreviewShellMac) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PreviewShellMac%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
