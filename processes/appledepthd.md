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

macOS 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/appledepthd)

## Why it gets busy

- Downloading depth estimation resources on demand. ([manp.gs](https://manp.gs/mac/8/appledepthd), documented)

## Is appledepthd a virus?

The genuine appledepthd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appledepthd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/appledepthd`.

## Can I disable appledepthd?

- Probably on-demand downloads of depth estimation resources; features that need them may then not work fully. (inferred)

## What does appledepthd do?

This launchd daemon runs as root, offers the Mach service com.apple.appledepthd, and links Apple's AppleDepthCore and UnifiedAssetFramework frameworks. Its man page says it takes no arguments and users should not launch it manually, but not which apps or features use it.

**Starts.** On demand.

**History.** First appeared in macOS 27.1, per its man page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.appledepthd`.
- **Network:** The man page mentions downloading resources but does not name the servers or say whether this process makes the connections itself.

## launchd jobs

- `com.apple.appledepthd` (daemon): `/System/Library/LaunchDaemons/com.apple.appledepthd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [appledepthd(8) man page](https://manp.gs/mac/8/appledepthd) (manp.gs): Online copy of Apple's man page, for readers without macOS 27.1 or later.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about appledepthd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appledepthd%3A%20&process=appledepthd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appledepthd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
