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

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/coreservicesd)

## Is coreservicesd a virus?

The genuine coreservicesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/coreservicesd`.

## Can I disable coreservicesd?

- Apple does not list what fails, but software that relies on the CoreServices frameworks would probably be affected. (inferred)

## What does coreservicesd do?

launchd runs it as a root daemon offering the Mach service com.apple.CoreServices.coreservicesd; Apple's manual page does not list its individual services. A comment in Apple's kernel source names it with fseventsd, mds and revisiond as watching file system events, and it is separate from launchservicesd, corespotlightd and CoreServicesUIAgent.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.27 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 4.2 to 4.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 6, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.CoreServices.coreservicesd`.

<details><summary>All 6 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.diskarbitrationd.access`
- `com.apple.private.vfs.fsevents-watcher`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.system-task-ports.token.control`

</details>

## launchd jobs

- `com.apple.coreservicesd` (daemon): `/System/Library/LaunchDaemons/com.apple.coreservicesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about coreservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreservicesd%3A%20&process=coreservicesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreservicesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
