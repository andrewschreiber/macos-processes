---
name: "datastored"
summary: "Probably stores or hands out data for other Apple software; no public source we found explains it."
summary_basis: inferred
path: "/usr/libexec/datastored"
kind: daemon
launchd_labels: ["com.apple.datastored"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# datastored

Probably stores or hands out data for other Apple software; no public source we found explains it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about datastored](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22datastored%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=datastored%3A%20&process=datastored) |

## What it does

This launchd daemon runs as root, offers one Mach service, com.apple.xpc.datastore, and links only the Foundation framework. It has no entitlements or man page, and which programs use it and what it stores are not known yet.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.datastored"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/datastored`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.xpc.datastore`.

## launchd jobs

- `com.apple.datastored` (daemon): `/System/Library/LaunchDaemons/com.apple.datastored.plist`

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

## Discuss datastored

Seen it use too much CPU, or know what is missing here? [Open an issue about datastored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=datastored%3A%20&process=datastored) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22datastored%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/datastored.md)
