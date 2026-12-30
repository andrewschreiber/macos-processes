---
name: "kcgend"
summary: "Probably helps build or install kernel collections, the startup files holding the macOS kernel and its extensions. Apple does not describe it."
summary_basis: inferred
path: "/usr/libexec/kcgend"
kind: daemon
launchd_labels: ["com.apple.kcgend"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kcgend

Probably helps build or install kernel collections, the startup files holding the macOS kernel and its extensions. Apple does not describe it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about kcgend](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcgend%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcgend%3A%20&process=kcgend) |

## What it does

launchd starts it as root when its job loads, with no Mach services; its entitlements name kernel collection building, boot policy, system NVRAM, the boot device, FileVault keys and the Preboot volume. That suggests work on startup files, but no source found confirms what it does or when, and Apple's kernelmanagerd man page, which covers the auxiliary kext collection, does not mention it.

**History.** A March 2024 test of launchd daemons around macOS 14.4 lists com.apple.kcgend, but launchctl could not find it in that Mac's system domain.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kcgend"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kcgend`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 10, among them protected system storage (2), security controls (1), credentials and keys (2), kernel and hardware (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.volume.Preboot`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.kernelmanagement.collection-builder`, `com.apple.private.kernelmanagement.helper`

**Other:** `com.apple.private.diskmanagement.set-boot-device`, `com.apple.private.iowatchdog.user-access`

</details>

## launchd jobs

- `com.apple.kcgend` (daemon): `/System/Library/LaunchDaemons/com.apple.kcgend.plist`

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

## Discuss kcgend

Seen it use too much CPU, or know what is missing here? [Open an issue about kcgend](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcgend%3A%20&process=kcgend) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcgend%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kcgend.md)
