---
name: "FileSystemUIAgent"
summary: "Probably the per-user helper that shows KernelEventAgent's file system messages, such as disk full or unresponsive file server notices."
summary_basis: inferred
path: "/System/Library/CoreServices/KernelEventAgent.bundle/Contents/Resources/FileSystemUIAgent.app/Contents/MacOS/FileSystemUIAgent"
kind: agent
launchd_labels: ["com.apple.FilesystemUI"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FileSystemUIAgent

Probably the per-user helper that shows KernelEventAgent's file system messages, such as disk full or unresponsive file server notices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about FileSystemUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FileSystemUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FileSystemUIAgent%3A%20&process=FileSystemUIAgent) |

## What it does

The launchd job com.apple.FilesystemUI runs the app, which sits inside KernelEventAgent.bundle, as the logged-in user, with no entitlements or registered Mach services. Apple does not document it, and its man page for KernelEventAgent credits that tool with the messages, so the split of work is an inference from the path and job name.

**History.** A published comparison of a macOS system file lists com.apple.FilesystemUI in macOS 10.12.3; its first appearance is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FileSystemUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/KernelEventAgent.bundle/Contents/Resources/FileSystemUIAgent.app/Contents/MacOS/FileSystemUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Full disk or unresponsive file server notices may not appear. ([inferred](https://keith.github.io/xcode-man-pages/KernelEventAgent.8.html))

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listener`.

## launchd jobs

- `com.apple.FilesystemUI` (agent): `/System/Library/LaunchAgents/com.apple.FilesystemUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FileSystemUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about FileSystemUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FileSystemUIAgent%3A%20&process=FileSystemUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FileSystemUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/filesystemuiagent.md)
