---
name: "wifiFirmwareLoader"
summary: "Loads firmware, settings (NVRAM) and the regulatory table into the Mac's Wi-Fi chip at system startup."
summary_basis: documented
path: "/usr/libexec/wifiFirmwareLoader"
kind: daemon
launchd_labels: ["com.apple.wifiFirmwareLoader"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# wifiFirmwareLoader

Loads firmware, settings (NVRAM) and the regulatory table into the Mac's Wi-Fi chip at system startup.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup, restarted under conditions |
| Connected with | Wi-Fi |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about wifiFirmwareLoader](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifiFirmwareLoader%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifiFirmwareLoader%3A%20&process=wifiFirmwareLoader) |

## What it does

Its entitlements allow it to open Wi-Fi driver interfaces in the kernel. Its launchd job registers no Mach services.

**History.** Its man page, dated April 19, 2017, appears in a macOS Mojave collection and keeps the same date and description in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wifiFirmwareLoader"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/wifiFirmwareLoader`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |
| Memory, login screen | 1.5 to 1.6 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Wi-Fi would probably not work after startup, because the chip would not receive its firmware. (inferred)

## Why it gets busy

- System startup, when it sends the files to the Wi-Fi chip. ([documented](https://www.unix.com/man_page/mojave/8/wififirmwareloader/))

**Normal or not?** One copy runs as root from /usr/libexec/wifiFirmwareLoader; launchd keeps it alive, so seeing it long after startup is expected.

## What it can reach

- **Entitlements:** 8, among them credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.developer.driverkit.userclient-access`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.corecapture.manager-access`, `com.apple.developer.hardened-process`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.wlan.authentication`, `com.apple.wlan.userclient`

</details>

## Files

- `/usr/share/firmware/wifi/`: Wi-Fi firmware on the system volume, probably read by this process. ([source](https://theapplewiki.com/wiki/Filesystem:/usr/share/firmware/wifi))

## launchd jobs

- `com.apple.wifiFirmwareLoader` (daemon): `/System/Library/LaunchDaemons/com.apple.wifiFirmwareLoader.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Cannot load patched firmware for 4355c0 (Issue \#212)](https://github.com/seemoo-lab/nexmon/issues/212) (github.com, 2018-04-19): Shows this process's log lines while loading firmware, including a failed load; unresolved.

## Not known yet

- A supported way to turn it off
- Fixes specific to this process
- What it connects to

## Discuss wifiFirmwareLoader

Seen it use too much CPU, or know what is missing here? [Open an issue about wifiFirmwareLoader](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifiFirmwareLoader%3A%20&process=wifiFirmwareLoader) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifiFirmwareLoader%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wififirmwareloader.md)
