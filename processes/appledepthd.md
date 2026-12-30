---
name: "appledepthd"
summary: "Manages depth estimation resources on demand, for example by downloading additional ones."
summary_basis: documented
path: "/usr/libexec/appledepthd"
kind: daemon
launchd_labels: ["com.apple.appledepthd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appledepthd

Manages depth estimation resources on demand, for example by downloading additional ones.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about appledepthd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appledepthd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appledepthd%3A%20&process=appledepthd) |

## What it does

This launchd daemon runs as root, offers the Mach service com.apple.appledepthd, and links Apple's AppleDepthCore and UnifiedAssetFramework frameworks. Its man page says it takes no arguments and users should not launch it manually, but not which apps or features use it.

**History.** First appeared in macOS 27.1, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appledepthd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/appledepthd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably on-demand downloads of depth estimation resources; features that need them may then not work fully. (inferred)

## Why it gets busy

- Downloading depth estimation resources on demand. ([documented](https://manp.gs/mac/8/appledepthd))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.appledepthd`.
- **Network:** The man page mentions downloading resources but does not name the servers or say whether this process makes the connections itself.

## launchd jobs

- `com.apple.appledepthd` (daemon): `/System/Library/LaunchDaemons/com.apple.appledepthd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [appledepthd(8) man page](https://manp.gs/mac/8/appledepthd) (manp.gs): Online copy of Apple's man page, for readers without macOS 27.1 or later.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss appledepthd

Seen it use too much CPU, or know what is missing here? [Open an issue about appledepthd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appledepthd%3A%20&process=appledepthd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appledepthd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appledepthd.md)
