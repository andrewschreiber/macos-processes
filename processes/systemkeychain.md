---
name: "systemkeychain"
summary: "Creates the System keychain, lets one keychain unlock another, and tests that the System keychain unlocks without a password."
summary_basis: documented
path: "/usr/sbin/systemkeychain"
kind: daemon
launchd_labels: ["com.apple.systemkeychain"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# systemkeychain

Creates the System keychain, lets one keychain unlock another, and tests that the System keychain unlocks without a password.

macOS 13 to 27 · Seen in a VM, not yet on a Mac · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/systemkeychain)

## Normal or not?

In Apple's older source, the background job exits after a 30-second check finds no new requests, so a brief appearance as root is expected.

## What you can do

- To test automatic unlocking (-t) with details (-v), run: sudo systemkeychain -v -t. **Risk:** In Apple's older source, the test locks, then unlocks the keychain. If automatic unlocking is broken, a passphrase prompt may appear and the keychain may stay locked. ([unix.com](https://unix.com/man-page/mojave/8/systemkeychain/), documented)
- If System keychain items vanish after a restart, look in /Library/Keychains for renamed System.keychain files with a date suffix. Copy them elsewhere before you change anything. **Risk:** Copies can hold secrets, so protect them. One admin reported that restoring the old files did not stop the problem. ([community.jamf.com](https://community.jamf.com/t5/jamf-pro/system-keychain-is-renamed-and-all-contents-deleted-after-reboot/m-p/150353), reported)

## Is systemkeychain a virus?

The genuine systemkeychain is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemkeychain"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/systemkeychain`.

## Can I disable systemkeychain?

- Probably the check that the System keychain exists and can be unlocked. Without a working one, system services could not read its secrets. (inferred)

## What does systemkeychain do?

The System keychain is the file /Library/Keychains/System.keychain, and the system handles its unlocking. In an older Apple source release, the launchd job starts this tool with the -d option when something connects to its socket. In that mode it runs /usr/libexec/security-checksystem, writes a marker file, and exits when idle. Current macOS may differ in these details.

**Starts.** On demand.

**Connected with.** System keychain, Keychain Access.

**History.** The man page says it appeared in Mac OS 10.2.0.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 2, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Listening sockets:** `Listener`.

<details><summary>All 2 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.SystemKeychain`

**Credentials and keys**

- `com.apple.private.securityd.keychain-master-key-extraction`

</details>

## Files

- `/Library/Keychains/System.keychain`: The default keychain the tool creates, tests, or changes. ([source](https://unix.com/man-page/mojave/8/systemkeychain/))
- `/var/db/SystemKey`: Unlock key for the System keychain, written when the tool creates it. Treat it as a secret. ([source](https://www.oreilly.com/library/view/mac-os-x/0596009437/re249.html))
- `/var/run/systemkeychaincheck.socket`: Socket that starts the launchd job in an older Apple source release. ([source](https://github.com/Apple-FOSS-Mirror/security_systemkeychain/blob/master/src/com.apple.systemkeychain.plist))
- `/var/run/systemkeychaincheck.done`: Marker file from the background mode in an older Apple source release. ([source](https://github.com/Apple-FOSS-Mirror/security_systemkeychain/blob/master/src/systemkeychain.cpp))

## launchd jobs

- `com.apple.systemkeychain` (daemon): `/System/Library/LaunchDaemons/com.apple.systemkeychain.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [security\_systemkeychain/src/systemkeychain.cpp](https://github.com/Apple-FOSS-Mirror/security_systemkeychain/blob/master/src/systemkeychain.cpp) (GitHub (Apple-FOSS-Mirror)): Mirror of older Apple source with each option, the background mode, and exact log messages.
2. [System keychain is renamed and all contents deleted after reboot](https://community.jamf.com/t5/jamf-pro/system-keychain-is-renamed-and-all-contents-deleted-after-reboot/m-p/150353) (Jamf Nation, 2016-12-09): Admins describe a System keychain replaced at every restart, with the log line. No fix except re-imaging.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about systemkeychain](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemkeychain%3A%20&process=systemkeychain) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemkeychain%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
