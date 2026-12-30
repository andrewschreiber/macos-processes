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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about CSCSupportd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CSCSupportd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CSCSupportd%3A%20&process=CSCSupportd) |

## What it does

Apple's manual expands the name as Core System Check Support daemon. launchd starts it at load, and it runs as root. Its entitlements cover Bluetooth, NFC hardware, antenna access, device administration over RemoteServiceDiscovery, and the MobileInBoxUpdate service. Apple does not explain publicly how it uses them.

**History.** The manual page is dated August 3, 2018, and an archived copy comes from macOS Mojave, so the daemon dates back at least to that release.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CSCSupportd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/CSCSupportd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.iokit.assertonlidclose`

**Other:** `com.apple.bluetooth.system`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.se`, `com.apple.private.CSCSupport.antenna-access`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.mobileinboxupdater.xpc`

</details>

## launchd jobs

- `com.apple.CSCSupportd` (daemon): `/System/Library/LaunchDaemons/com.apple.CSCSupportd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [cscsupportd(8) mojave man page](https://www.unix.com/man_page/mojave/8/cscsupportd/) (unix.com): Archived copy of Apple's manual page from macOS Mojave.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss CSCSupportd

Seen it use too much CPU, or know what is missing here? [Open an issue about CSCSupportd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CSCSupportd%3A%20&process=CSCSupportd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CSCSupportd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cscsupportd.md)
