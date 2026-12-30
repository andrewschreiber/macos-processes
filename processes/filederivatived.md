---
name: "filederivatived"
summary: "Extracts text and index data from your files for macOS indexing and intelligence features."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/FileDerivatives.framework/Support/filederivatived"
kind: agent
launchd_labels: ["com.apple.filederivatived"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# filederivatived

Extracts text and index data from your files for macOS indexing and intelligence features.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about filederivatived](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22filederivatived%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=filederivatived%3A%20&process=filederivatived) |

## What it does

This per-user launchd agent offers the Mach service com.apple.FileDerivativeService; Apple's man page says not to invoke it directly. Its entitlements include com.apple.spotlight.import, which suggests a link to Spotlight importing, and RunningBoard rights to launch extensions and terminate processes, so it probably hands some work to extensions.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.filederivatived"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FileDerivatives.framework/Support/filederivatived`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Indexing and intelligence features may get incomplete data; the exact effect is not documented. (inferred)

## Why it gets busy

- Probably when many user files are new or changed. (inferred)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.FileDerivativeService`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.sandbox.profile:embedded`, `com.apple.runningboard.launch_extensions`, `com.apple.runningboard.terminateprocess`, `com.apple.spotlight.import`

</details>

## launchd jobs

- `com.apple.filederivatived` (agent), session: Background, Aqua: `/System/Library/LaunchAgents/com.apple.filederivatived.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss filederivatived

Seen it use too much CPU, or know what is missing here? [Open an issue about filederivatived](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=filederivatived%3A%20&process=filederivatived) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22filederivatived%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/filederivatived.md)
