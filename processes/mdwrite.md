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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mdwrite)

## Why is mdwrite using so much CPU?

- One user of an M1 Mac mini with an encrypted external Time Machine backup saw it near 100% CPU, even after disconnecting the drive; cause not established. ([forums.macrumors.com](https://forums.macrumors.com/threads/mdwrite-process-on-m1-takes-100-cpu.2287666), reported, not rechecked)

## Is mdwrite a virus?

The genuine mdwrite is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdwrite"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdwrite`.

## What does mdwrite do?

Part of Apple's Metadata framework, it is run by launchd as a user agent, offers the Mach service com.apple.metadata.mdwrite, has a private Spotlight entitlement and links SpotlightServerKit. One tutorial groups it with mds, mds\_stores and mdworker as Spotlight background processes, but does not explain its separate job.

**Starts.** On demand.

**Connected with.** Spotlight.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 3, among them private user data (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.metadata.mdwrite`.

<details><summary>All 3 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `keychain-access-groups`

**Other**

- `com.apple.private.spotlight.mdwrite`

</details>

## launchd jobs

- `com.apple.metadata.mdwrite` (agent): `/System/Library/LaunchAgents/com.apple.metadata.mdwrite.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [mdwrite process on m1 takes 100 cpu](https://forums.macrumors.com/threads/mdwrite-process-on-m1-takes-100-cpu.2287666) (MacRumors Forums): A user report of sustained high CPU on an M1 Mac mini.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about mdwrite](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdwrite%3A%20&process=mdwrite) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdwrite%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
