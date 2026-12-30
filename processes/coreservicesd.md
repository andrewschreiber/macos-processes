---
name: "coreservicesd"
summary: "Provides various services for Apple's CoreServices frameworks, used by apps and macOS. Apple's manual page says it must not be terminated."
summary_basis: documented
path: "/System/Library/CoreServices/coreservicesd"
kind: daemon
launchd_labels: ["com.apple.coreservicesd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coreservicesd

Provides various services for Apple's CoreServices frameworks, used by apps and macOS. Apple's manual page says it must not be terminated.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about coreservicesd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreservicesd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreservicesd%3A%20&process=coreservicesd) |

## What it does

launchd runs it as a root daemon offering the Mach service com.apple.CoreServices.coreservicesd; Apple's manual page does not list its individual services. A comment in Apple's kernel source names it with fseventsd, mds and revisiond as watching file system events, and it is separate from launchservicesd, corespotlightd and CoreServicesUIAgent.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/coreservicesd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.27 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 4.2 to 4.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple does not list what fails, but software that relies on the CoreServices frameworks would probably be affected. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 6, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.CoreServices.coreservicesd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.diskarbitrationd.access`, `com.apple.private.vfs.fsevents-watcher`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.system-task-ports.token.control`

</details>

## launchd jobs

- `com.apple.coreservicesd` (daemon): `/System/Library/LaunchDaemons/com.apple.coreservicesd.plist`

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

## Discuss coreservicesd

Seen it use too much CPU, or know what is missing here? [Open an issue about coreservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreservicesd%3A%20&process=coreservicesd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreservicesd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coreservicesd.md)
