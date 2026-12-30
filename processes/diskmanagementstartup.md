---
name: "diskmanagementstartup"
summary: "Does startup cleanup and configuration for DiskManagement, the macOS disk management framework, and its daemon, diskmanagementd."
summary_basis: documented
path: "/usr/libexec/diskmanagementstartup"
kind: daemon
launchd_labels: ["com.apple.diskmanagementstartup"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diskmanagementstartup

Does startup cleanup and configuration for DiskManagement, the macOS disk management framework, and its daemon, diskmanagementd.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/diskmanagementstartup)

## Is diskmanagementstartup a virus?

The genuine diskmanagementstartup is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskmanagementstartup"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diskmanagementstartup`.

## Can I disable diskmanagementstartup?

- Armed startup actions would probably not be carried out; Apple does not list what they are. ([unix.com](https://www.unix.com/man-page/mojave/8/diskmanagementstartup/), inferred)

## What does diskmanagementstartup do?

The framework or diskmanagementd can arm actions for this helper tool, itself a DiskManagement client, which launchd runs as root. It has no configuration options, and Apple says users should not run it manually.

**Starts.** Restarted under conditions.

**Connected with.** Disk management (diskutil).

**History.** The man page is dated 15 June 2016; an online copy comes from macOS Mojave, so the tool dates back at least to that release.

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

## launchd jobs

- `com.apple.diskmanagementstartup` (daemon): `/System/Library/LaunchDaemons/com.apple.diskmanagementstartup.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about diskmanagementstartup](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskmanagementstartup%3A%20&process=diskmanagementstartup) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskmanagementstartup%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
