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

macOS 13 to 27 · Seen in a VM, not yet on a Mac · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/wififirmwareloader)

## Why it gets busy

- System startup, when it sends the files to the Wi-Fi chip. ([unix.com](https://www.unix.com/man_page/mojave/8/wififirmwareloader/), documented)

**Normal or not?** One copy runs as root from /usr/libexec/wifiFirmwareLoader; launchd keeps it alive, so seeing it long after startup is expected.

## Is wifiFirmwareLoader a virus?

The genuine wifiFirmwareLoader is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.wifiFirmwareLoader"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/wifiFirmwareLoader`.

## Can I disable wifiFirmwareLoader?

- Wi-Fi would probably not work after startup, because the chip would not receive its firmware. (inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does wifiFirmwareLoader do?

Its entitlements allow it to open Wi-Fi driver interfaces in the kernel. Its launchd job registers no Mach services.

**Starts.** At startup, restarted under conditions.

**Connected with.** Wi-Fi.

**History.** Its man page, dated April 19, 2017, appears in a macOS Mojave collection and keeps the same date and description in macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |
| Memory, login screen | 1.5 to 1.6 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 8, among them credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All 8 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.sik.access`

**Kernel and hardware**

- `com.apple.developer.driverkit.userclient-access`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.corecapture.manager-access`
- `com.apple.developer.hardened-process`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `com.apple.wlan.authentication`
- `com.apple.wlan.userclient`

</details>

## Files

- `/usr/share/firmware/wifi/`: Wi-Fi firmware on the system volume, probably read by this process. ([source](https://theapplewiki.com/wiki/Filesystem:/usr/share/firmware/wifi))

## launchd jobs

- `com.apple.wifiFirmwareLoader` (daemon): `/System/Library/LaunchDaemons/com.apple.wifiFirmwareLoader.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Cannot load patched firmware for 4355c0 (Issue \#212)](https://github.com/seemoo-lab/nexmon/issues/212) (github.com, 2018-04-19): Shows this process's log lines while loading firmware, including a failed load; unresolved.

## What is missing

Fixes specific to this process, a supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about wifiFirmwareLoader](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifiFirmwareLoader%3A%20&process=wifiFirmwareLoader) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifiFirmwareLoader%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
