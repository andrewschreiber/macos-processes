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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/remotepairtool)

## Is RemotePairTool a virus?

The genuine RemotePairTool is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.RemotePairTool"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemotePairTool`.

## Can I disable RemotePairTool?

- Pairing an infrared Apple Remote. One user in the OS X Lion era could not pair a remote until this daemon's missing launchd file was put back. (reported)

## What does RemotePairTool do?

This launchd daemon runs as root and offers one Mach service, com.apple.RemotePairTool; a comment in a user script calls it a daemon for pairing IR remotes. No Apple description was found, and what it does on current Macs is not confirmed.

**Starts.** On demand.

**Connected with.** Apple Remote (infrared) pairing.

**History.** A list of launchd services generated on macOS 10.15 Catalina already includes it, with the job name in lowercase as com.apple.remotepairtool.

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
- **Mach services:** `com.apple.RemotePairTool`.

## launchd jobs

- `com.apple.RemotePairTool` (daemon): `/System/Library/LaunchDaemons/com.apple.remotepairtool.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about RemotePairTool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemotePairTool%3A%20&process=RemotePairTool) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemotePairTool%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
