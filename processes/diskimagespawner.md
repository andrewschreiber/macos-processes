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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about diskimagespawner](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskimagespawner%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskimagespawner%3A%20&process=diskimagespawner) |

## What it does

launchd runs it from /usr/libexec, and other processes, not known exactly, can reach it through the Mach services com.apple.diskimagespawner and com.apple.diskimagespawner.xpc. Its private entitlement com.apple.diskimages.creator-uc suggests that it can ask the disk image system to create disk image devices.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskimagespawner"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diskimagespawner`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.diskimagespawner`, `com.apple.diskimagespawner.xpc`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.diskimages.creator-uc`, `platform-application`

</details>

## launchd jobs

- `com.apple.diskimagespawner` (daemon): `/System/Library/LaunchDaemons/com.apple.diskimagespawner.plist`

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

## Discuss diskimagespawner

Seen it use too much CPU, or know what is missing here? [Open an issue about diskimagespawner](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskimagespawner%3A%20&process=diskimagespawner) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskimagespawner%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskimagespawner.md)
