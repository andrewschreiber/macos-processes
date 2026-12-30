---
name: "FindMyMacMessenger"
summary: "Probably shows Find My Mac's on-screen messages and alerts, such as the one when you play a sound on a lost Mac."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FindMyMac.framework/Resources/FindMyMacMessenger.app/Contents/MacOS/FindMyMacMessenger"
kind: daemon
launchd_labels: ["com.apple.findmymacmessenger"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FindMyMacMessenger

Probably shows Find My Mac's on-screen messages and alerts, such as the one when you play a sound on a lost Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Find My Mac, Find My |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about FindMyMacMessenger](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyMacMessenger%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyMacMessenger%3A%20&process=FindMyMacMessenger) |

## What it does

Part of Apple's private FindMyMac framework, it is defined twice in launchd under one label, as an agent for the logged-in user and as a root daemon, and is reachable through the Mach service com.apple.findmymacmessenger. It links AppKit and SkyLight, which fits a program that draws on the screen, but no Apple document found describes its job.

**History.** A public script repository has its launchd daemon file in a folder for OS X 10.8, and a list of OS X 10.10 launchd jobs shows the same program path.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FindMyMacMessenger"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FindMyMac.framework/Resources/FindMyMacMessenger.app/Contents/MacOS/FindMyMacMessenger`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Find My Mac alerts and messages on this Mac's screen; no source found confirms which ones. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All (or Show More Apps) \> Find My Mac. This turns off all of Find My Mac and Activation Lock, and requires your Apple Account password.

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.findmymacmessenger`.

## launchd jobs

- `com.apple.findmymacmessenger` (daemon): `/System/Library/LaunchDaemons/com.apple.findmymacmessenger.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.findmymacmessenger.plist (sysBuilder 10.8)](https://github.com/rustymyers/scripts/blob/master/shell/sysBuilder/10.8/LaunchDaemons/com.apple.findmymacmessenger.plist) (GitHub): Older launchd daemon file, with its Mach service and one-second throttle interval.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FindMyMacMessenger

Seen it use too much CPU, or know what is missing here? [Open an issue about FindMyMacMessenger](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyMacMessenger%3A%20&process=FindMyMacMessenger) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyMacMessenger%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmymacmessenger.md)
