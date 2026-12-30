---
name: "CSCSupportd"
summary: "Daemon that listens for requests to return a system property; Apple's manual does not say which or who asks."
summary_basis: documented
path: "/usr/libexec/CSCSupportd"
kind: daemon
launchd_labels: ["com.apple.CSCSupportd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CSCSupportd

Daemon that listens for requests to return a system property; Apple's manual does not say which or who asks.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/cscsupportd)

## Is CSCSupportd a virus?

The genuine CSCSupportd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CSCSupportd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/CSCSupportd`.

## What does CSCSupportd do?

Apple's manual expands the name as Core System Check Support daemon. launchd starts it at load, and it runs as root. Its entitlements cover Bluetooth, NFC hardware, antenna access, device administration over RemoteServiceDiscovery, and the MobileInBoxUpdate service. Apple does not explain publicly how it uses them.

**Starts.** At startup.

**History.** The manual page is dated August 3, 2018, and an archived copy comes from macOS Mojave, so the daemon dates back at least to that release.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 7 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.iokit.assertonlidclose`

**Other**

- `com.apple.bluetooth.system`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.se`
- `com.apple.private.CSCSupport.antenna-access`
- `com.apple.private.RemoteServiceDiscovery.device-admin`
- `com.apple.private.mobileinboxupdater.xpc`

</details>

## launchd jobs

- `com.apple.CSCSupportd` (daemon): `/System/Library/LaunchDaemons/com.apple.CSCSupportd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [cscsupportd(8) mojave man page](https://www.unix.com/man_page/mojave/8/cscsupportd/) (unix.com): Archived copy of Apple's manual page from macOS Mojave.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CSCSupportd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CSCSupportd%3A%20&process=CSCSupportd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CSCSupportd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
