---
name: "securityd_system"
summary: "Background service that controls access and changes to system keychain items for programs that need them."
summary_basis: documented
path: "/usr/libexec/securityd_system"
kind: daemon
launchd_labels: ["com.apple.securityd.system"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# securityd\_system

Background service that controls access and changes to system keychain items for programs that need them.

macOS 14, 15, 26, 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/securityd_system)

## Why it gets busy

- Probably when programs read, add or change many system keychain items. (inferred)

## Is securityd\_system a virus?

The genuine securityd\_system is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.securityd_system"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/securityd_system`.

## Can I disable securityd\_system?

- Programs that rely on it would probably fail to read or change system keychain items. ([keith.github.io](https://keith.github.io/xcode-man-pages/securityd_system.8.html), inferred)

## What does securityd\_system do?

Apple's man page calls this root launch daemon, separate from /usr/sbin/securityd, the system keychain agent; it answers on the Mach service com.apple.securityd.systemkeychain. Its entitlements cover keychain storage, keybags and database encryption, so it probably keeps its items in an encrypted database.

**Starts.** On demand.

**Connected with.** System keychain.

**History.** The man page is dated October 20, 2022; an online copy is labeled Mac OS X 14. No source found says when the process first shipped.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 26 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 13, among them protected system storage (1), credentials and keys (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.securityd.systemkeychain`.

<details><summary>All 13 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.Keychains`

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.keybag.create`
- `com.apple.keystore.lockassertion`
- `com.apple.private.applecredentialmanager.allow`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.mkb.usersession.info`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.private.xpc.launchd.ios-system-session`
- `com.apple.security.script-restrictions`
- `com.apple.symptom_diagnostics.report`

</details>

## launchd jobs

- `com.apple.securityd.system` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.securityd.system.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [securityd\_system(8)](https://keith.github.io/xcode-man-pages/securityd_system.8.html) (keith.github.io, 2022-10-20): Apple's short man page, readable without a Mac.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about securityd\_system](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=securityd_system%3A%20&process=securityd_system) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22securityd_system%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
