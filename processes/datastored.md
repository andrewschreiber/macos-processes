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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/datastored)

## Is datastored a virus?

The genuine datastored is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.datastored"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/datastored`.

## What does datastored do?

This launchd daemon runs as root, offers one Mach service, com.apple.xpc.datastore, and links only the Foundation framework. It has no entitlements or man page, and which programs use it and what it stores are not known yet.

**Starts.** On demand.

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
- **Mach services:** `com.apple.xpc.datastore`.

## launchd jobs

- `com.apple.datastored` (daemon): `/System/Library/LaunchDaemons/com.apple.datastored.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about datastored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=datastored%3A%20&process=datastored) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22datastored%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
