---
name: "RemotePairTool"
summary: "Probably handles pairing between a Mac and an infrared Apple Remote, used with older Macs that have an infrared receiver."
summary_basis: reported
path: "/System/Library/CoreServices/RemotePairTool"
kind: daemon
launchd_labels: ["com.apple.RemotePairTool"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# RemotePairTool

Probably handles pairing between a Mac and an infrared Apple Remote, used with older Macs that have an infrared receiver.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apple Remote (infrared) pairing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about RemotePairTool](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemotePairTool%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemotePairTool%3A%20&process=RemotePairTool) |

## What it does

This launchd daemon runs as root and offers one Mach service, com.apple.RemotePairTool; a comment in a user script calls it a daemon for pairing IR remotes. No Apple description was found, and what it does on current Macs is not confirmed.

**History.** A list of launchd services generated on macOS 10.15 Catalina already includes it, with the job name in lowercase as com.apple.remotepairtool.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.RemotePairTool"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemotePairTool`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Pairing an infrared Apple Remote. One user in the OS X Lion era could not pair a remote until this daemon's missing launchd file was put back. (reported)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.RemotePairTool`.

## launchd jobs

- `com.apple.RemotePairTool` (daemon): `/System/Library/LaunchDaemons/com.apple.remotepairtool.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss RemotePairTool

Seen it use too much CPU, or know what is missing here? [Open an issue about RemotePairTool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemotePairTool%3A%20&process=RemotePairTool) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemotePairTool%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/remotepairtool.md)
