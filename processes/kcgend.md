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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/kcgend)

## Is kcgend a virus?

The genuine kcgend is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.kcgend"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kcgend`.

## What does kcgend do?

launchd starts it as root when its job loads, with no Mach services; its entitlements name kernel collection building, boot policy, system NVRAM, the boot device, FileVault keys and the Preboot volume. That suggests work on startup files, but no source found confirms what it does or when, and Apple's kernelmanagerd man page, which covers the auxiliary kext collection, does not mention it.

**Starts.** At startup.

**History.** A March 2024 test of launchd daemons around macOS 14.4 lists com.apple.kcgend, but launchctl could not find it in that Mac's system domain.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 10, among them protected system storage (2), security controls (1), credentials and keys (2), kernel and hardware (3). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.volume.Preboot`
- `com.apple.rootless.volume.iSCPreboot`

**Security controls**

- `com.apple.private.security.bootpolicy`

**Credentials and keys**

- `com.apple.keystore.filevault`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.private.kernelmanagement.collection-builder`
- `com.apple.private.kernelmanagement.helper`

**Other**

- `com.apple.private.diskmanagement.set-boot-device`
- `com.apple.private.iowatchdog.user-access`

</details>

## launchd jobs

- `com.apple.kcgend` (daemon): `/System/Library/LaunchDaemons/com.apple.kcgend.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about kcgend](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcgend%3A%20&process=kcgend) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcgend%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
