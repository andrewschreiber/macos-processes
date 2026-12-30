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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Xcode Previews, SwiftUI previews in the Xcode canvas |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14, 15 at `/System/Library/PrivateFrameworks/PreviewsOSSupport.framework/Versions/A/XPCServices/PreviewShellMac.xpc/Contents/MacOS/PreviewShellMac` |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about PreviewShellMac](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PreviewShellMac%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PreviewShellMac%3A%20&process=PreviewShellMac) |

## What it does

Part of macOS, not the Xcode app bundle, it is run by launchd as the logged-in user under the job com.apple.dt.previewsviewservice; Apple's man page says it has no configuration options and users should not run it manually. Its entitlements let it launch and terminate other processes, so it probably manages preview hosts, and its widget-related ones (chronoservices, chrono-extension-host) suggest it also handles widget previews.

**History.** Apple's man page is dated January 6, 2021.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PreviewShellMac"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PreviewShellMac.app/Contents/MacOS/PreviewShellMac`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Xcode Previews would probably fail to load, at least those that run on the Mac. (inferred)

## Why it gets busy

- One developer saw it hold more than 10 GB of memory, even after quitting Xcode, with no confirmed cause. ([reported](https://x.com/tualatrix/status/1919600701380145654), not rechecked)
- Probably while Xcode shows or refreshes a preview. (inferred)

## What it can reach

- **Entitlements:** 19. They show what it may do, not what it does.
- **Mach services:** `com.apple.preview-shell-mac.host-agent-pipe-services`, `com.apple.preview-shell-mac.host-shell-pipe-services`, `com.apple.preview-shell-mac.shell-agent-pipe-services`, `com.apple.preview-shell-mac.system-services`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.QuartzCore.global-capture`, `com.apple.chronoservices`, `com.apple.dt.previewsd.allowed`, `com.apple.osanalytics.canusediagnosticmonitor`, `com.apple.private.chrono-extension-host`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.oop-jit.loader`, `com.apple.private.responsibility.set-to-other`, `com.apple.private.viewbridge.preview`, `com.apple.runningboard.assertions.chronod`, `com.apple.runningboard.assertions.frontboard`, `com.apple.runningboard.assertions.xcodepreviews`, `com.apple.runningboard.hereditarygrantoriginator`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.primitiveattribute`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.runningboard.trustedtarget`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.dt.previewsviewservice` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.dt.previewsviewservice.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Post by 图拉鼎 (tualatrix) on PreviewShellMac memory use](https://x.com/tualatrix/status/1919600701380145654) (X, 2025): First-hand report, in Chinese, of the high memory use.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss PreviewShellMac

Seen it use too much CPU, or know what is missing here? [Open an issue about PreviewShellMac](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PreviewShellMac%3A%20&process=PreviewShellMac) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PreviewShellMac%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/previewshellmac.md)
