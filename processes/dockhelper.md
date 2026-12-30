---
name: "DockHelper"
summary: "Probably does work for the Dock in a separate process; Apple does not document its exact job."
summary_basis: inferred
path: "/System/Library/CoreServices/Dock.app/Contents/XPCServices/DockHelper.xpc/Contents/MacOS/DockHelper"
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

# DockHelper

Probably does work for the Dock in a separate process; Apple does not document its exact job.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Dock |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about DockHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DockHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DockHelper%3A%20&process=DockHelper) |

## What it does

This XPC service inside Dock.app (com.apple.dock.helper) has no launchd job of its own and no entitlements. It links Apple's IconServices and Uninstall frameworks, so it may handle icons or app removal, but no source found confirms this.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dock.helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Dock.app/Contents/XPCServices/DockHelper.xpc/Contents/MacOS/DockHelper`.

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

## Discuss DockHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about DockHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DockHelper%3A%20&process=DockHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DockHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dockhelper.md)
