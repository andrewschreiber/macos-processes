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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Disk management (diskutil) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about diskmanagementstartup](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskmanagementstartup%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskmanagementstartup%3A%20&process=diskmanagementstartup) |

## What it does

The framework or diskmanagementd can arm actions for this helper tool, itself a DiskManagement client, which launchd runs as root. It has no configuration options, and Apple says users should not run it manually.

**History.** The man page is dated 15 June 2016; an online copy comes from macOS Mojave, so the tool dates back at least to that release.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskmanagementstartup"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diskmanagementstartup`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Armed startup actions would probably not be carried out; Apple does not list what they are. ([inferred](https://www.unix.com/man-page/mojave/8/diskmanagementstartup/))

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.diskmanagementstartup` (daemon): `/System/Library/LaunchDaemons/com.apple.diskmanagementstartup.plist`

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

## Discuss diskmanagementstartup

Seen it use too much CPU, or know what is missing here? [Open an issue about diskmanagementstartup](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskmanagementstartup%3A%20&process=diskmanagementstartup) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskmanagementstartup%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskmanagementstartup.md)
