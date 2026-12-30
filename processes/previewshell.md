---
name: "PreviewShell"
summary: "Probably the macOS host for Xcode Previews, which appears to manage the processes that draw live interface previews, including SwiftUI."
summary_basis: inferred
path: "/System/Library/CoreServices/PreviewShell.app/Contents/MacOS/PreviewShell"
kind: agent
launchd_labels: ["com.apple.previewshellapp"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PreviewShell

Probably the macOS host for Xcode Previews, which appears to manage the processes that draw live interface previews, including SwiftUI.

macOS 14, 15, 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/previewshell)

## Why it gets busy

- Probably when Xcode loads or refreshes a preview. (inferred)

## What you can do

- If Xcode shows "PreviewShell quit unexpectedly" and the canvas stays broken, run: xcrun simctl --set previews shutdown all. Then reload the preview, as an Apple engineer advised for Xcode 16. **Risk:** Shuts down all simulators in the previews device set, stopping running previews. May not help with previews that run directly on the Mac. ([developer.apple.com](https://developer.apple.com/forums/thread/762993), documented, not rechecked)
- Quit and reopen Xcode, a workaround the Apple engineer also confirmed. **Risk:** Running builds, debug sessions and previews stop. The crash can come back. ([developer.apple.com](https://developer.apple.com/forums/thread/762993), documented, not rechecked)
- In Xcode, turn on Editor \> Canvas \> Use Legacy Previews Execution. One developer said this stopped the crashes in Xcode 16. **Risk:** Previews use the older execution method. This is one person's result, and the option may differ in newer Xcode versions. ([developer.apple.com](https://developer.apple.com/forums/thread/762993), reported, not rechecked)

## Is PreviewShell a virus?

The genuine PreviewShell is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.PreviewShell"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PreviewShell.app/Contents/MacOS/PreviewShell`.

## Can I disable PreviewShell?

- Xcode Previews that run on the Mac would probably fail to load or update. (inferred)

## What does PreviewShell do?

This launchd agent runs as the logged-in user from the job com.apple.previewshellapp, and its Mach service names suggest that it passes messages between Xcode and the preview processes. Its entitlements let it launch and terminate other processes, and one is a RunningBoard assertion named for Xcode Previews; Apple has no man page for it, so its exact duties are not confirmed.

**Starts.** On demand.

**Connected with.** Xcode Previews, Xcode canvas, SwiftUI previews.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 15, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.preview-shell.host-agent-pipe-services`, `com.apple.preview-shell.host-shell-pipe-services`, `com.apple.preview-shell.shell-agent-pipe-services`, `com.apple.preview-shell.system-services`.

<details><summary>All 15 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.QuartzCore.global-capture`
- `com.apple.osanalytics.canusediagnosticmonitor`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.oop-jit.loader`
- `com.apple.runningboard.assertions.frontboard`
- `com.apple.runningboard.assertions.xcodepreviews`
- `com.apple.runningboard.hereditarygrantoriginator`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.primitiveattribute`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.runningboard.trustedtarget`
- `com.apple.springboard.allowIconVisibilityChanges`

</details>

## launchd jobs

- `com.apple.previewshellapp` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.previewshellapp.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [PreviewShell crashes and breaks the preview canvas](https://developer.apple.com/forums/thread/762993) (Apple Developer Forums, 2024-08): An Apple engineer confirms a known Xcode 16 issue, and developers compare workarounds; the macOS version is not stated.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about PreviewShell](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PreviewShell%3A%20&process=PreviewShell) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PreviewShell%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
