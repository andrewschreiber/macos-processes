---
name: "mdwrite"
summary: "Probably a Spotlight helper that writes file metadata for the logged-in user. We found no public Apple description."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdwrite"
kind: agent
launchd_labels: ["com.apple.metadata.mdwrite"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mdwrite

Probably a Spotlight helper that writes file metadata for the logged-in user. We found no public Apple description.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about mdwrite](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdwrite%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdwrite%3A%20&process=mdwrite) |

## What it does

Part of Apple's Metadata framework, it is run by launchd as a user agent, offers the Mach service com.apple.metadata.mdwrite, has a private Spotlight entitlement and links SpotlightServerKit. One tutorial groups it with mds, mds\_stores and mdworker as Spotlight background processes, but does not explain its separate job.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdwrite"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdwrite`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- One user of an M1 Mac mini with an encrypted external Time Machine backup saw it near 100% CPU, even after disconnecting the drive; cause not established. ([reported](https://forums.macrumors.com/threads/mdwrite-process-on-m1-takes-100-cpu.2287666), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 3, among them private user data (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.metadata.mdwrite`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.private.spotlight.mdwrite`

</details>

## launchd jobs

- `com.apple.metadata.mdwrite` (agent): `/System/Library/LaunchAgents/com.apple.metadata.mdwrite.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mdwrite process on m1 takes 100 cpu](https://forums.macrumors.com/threads/mdwrite-process-on-m1-takes-100-cpu.2287666) (MacRumors Forums): A user report of sustained high CPU on an M1 Mac mini.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mdwrite

Seen it use too much CPU, or know what is missing here? [Open an issue about mdwrite](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdwrite%3A%20&process=mdwrite) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdwrite%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mdwrite.md)
