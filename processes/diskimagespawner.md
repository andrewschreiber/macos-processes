---
name: "diskimagespawner"
summary: "Probably a root helper that starts disk image work for other parts of macOS; no Apple documentation or public description was found."
summary_basis: inferred
path: "/usr/libexec/diskimagespawner"
kind: daemon
launchd_labels: ["com.apple.diskimagespawner"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diskimagespawner

Probably a root helper that starts disk image work for other parts of macOS; no Apple documentation or public description was found.

macOS 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/diskimagespawner)

## Is diskimagespawner a virus?

The genuine diskimagespawner is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskimagespawner"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diskimagespawner`.

## What does diskimagespawner do?

launchd runs it from /usr/libexec, and other processes, not known exactly, can reach it through the Mach services com.apple.diskimagespawner and com.apple.diskimagespawner.xpc. Its private entitlement com.apple.diskimages.creator-uc suggests that it can ask the disk image system to create disk image devices.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.diskimagespawner`, `com.apple.diskimagespawner.xpc`.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.diskimages.creator-uc`
- `platform-application`

</details>

## launchd jobs

- `com.apple.diskimagespawner` (daemon): `/System/Library/LaunchDaemons/com.apple.diskimagespawner.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about diskimagespawner](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskimagespawner%3A%20&process=diskimagespawner) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskimagespawner%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
