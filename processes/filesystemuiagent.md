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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/filesystemuiagent)

## Is FileSystemUIAgent a virus?

The genuine FileSystemUIAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.FileSystemUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/KernelEventAgent.bundle/Contents/Resources/FileSystemUIAgent.app/Contents/MacOS/FileSystemUIAgent`.

## Can I disable FileSystemUIAgent?

- Full disk or unresponsive file server notices may not appear. ([keith.github.io](https://keith.github.io/xcode-man-pages/KernelEventAgent.8.html), inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does FileSystemUIAgent do?

The launchd job com.apple.FilesystemUI runs the app, which sits inside KernelEventAgent.bundle, as the logged-in user, with no entitlements or registered Mach services. Apple does not document it, and its man page for KernelEventAgent credits that tool with the messages, so the split of work is an inference from the path and job name.

**Starts.** On demand.

**History.** A published comparison of a macOS system file lists com.apple.FilesystemUI in macOS 10.12.3; its first appearance is not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listener`.

## launchd jobs

- `com.apple.FilesystemUI` (agent): `/System/Library/LaunchAgents/com.apple.FilesystemUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about FileSystemUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FileSystemUIAgent%3A%20&process=FileSystemUIAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FileSystemUIAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
