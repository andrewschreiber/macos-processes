---
name: "previewsd"
summary: "The daemon for Xcode Previews, the live view of an app's interface that Xcode shows next to the code."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PreviewsOSSupport.framework/Support/previewsd"
kind: agent
launchd_labels: ["com.apple.dt.previewsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# previewsd

The daemon for Xcode Previews, the live view of an app's interface that Xcode shows next to the code.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Xcode Previews, Xcode canvas, SwiftUI previews |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about previewsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22previewsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=previewsd%3A%20&process=previewsd) |

## What it does

This launchd agent runs as the logged-in user, not root, with Mach services for previews, installs, message pipes, process exits and crashes. Its entitlements let it launch, debug and terminate apps, which suggests that it manages preview processes; Apple's man page says it has no configuration options and that users should not run it manually.

**History.** The man page is dated January 6, 2021. No source found says when the process first shipped.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.previewsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PreviewsOSSupport.framework/Support/previewsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Xcode Previews would probably fail to install, launch or update. No source found describes the exact effect. (inferred)

## Why it gets busy

- Probably when code is edited with a preview open, as Xcode then recompiles and reruns it. No source measures previewsd's share of this work. ([inferred](https://developer.apple.com/videos/play/wwdc2023/10252/))

## What it can reach

- **Entitlements:** 18, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.dt.previewsd.agentpipeservice`, `com.apple.dt.previewsd.agentpipeservice.mac`, `com.apple.dt.previewsd.crashlistener`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.frontboard.debugapplications`, `com.apple.frontboard.launchapplications`, `com.apple.mkb.usersession.info`, `com.apple.private.InstallCoordination.allowed`, `com.apple.private.MobileContainerManager.deleteContainerContent`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.runningboard.assertions.xcodepreviews`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.system-groups`, `com.apple.security.ts.tmpdir`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.dt.previewsd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.dt.previewsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Render standalone framework previews without previewsd](https://github.com/lynnswap/XcodeMCPKit/issues/346) (GitHub, 2026-10-15): A third-party tool's developers describe rendering framework previews without this daemon, with XCPreviewAgent as Xcode's native host.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss previewsd

Seen it use too much CPU, or know what is missing here? [Open an issue about previewsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=previewsd%3A%20&process=previewsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22previewsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/previewsd.md)
