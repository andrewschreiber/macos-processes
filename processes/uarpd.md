---
name: "uarpd"
summary: "Manages UARP devices. UARP is Apple's protocol for delivering firmware updates to accessories such as AirPods and MagSafe chargers."
summary_basis: reported
path: "/usr/libexec/uarpd"
kind: daemon
launchd_labels: ["com.apple.uarpd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# uarpd

Manages UARP devices. UARP is Apple's protocol for delivering firmware updates to accessories such as AirPods and MagSafe chargers.

macOS 26, 27 · Macs and VMs · daemon, runs as \_accessoryupdater

[Web page with charts](https://usesour.com/docs/macos/uarpd)

## Why it gets busy

- Probably when a connected accessory exchanges update data. ([mzamat.io](https://www.mzamat.io/blog/cve-2026-86924-bluetooth-uarp-heap-overflow/), inferred)

## Is uarpd a virus?

The genuine uarpd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.uarpd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/uarpd`.

## Can I disable uarpd?

- Probably firmware updates from this Mac to UARP accessories. (inferred)

**`launchctl disable`** (`com.apple.uarpd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does uarpd do?

A security researcher says it processes update data coming from a connected accessory. launchd runs it as \_accessoryupdater, not root, with Mach services for accessory endpoint control, endpoint transport and notice that asset personalization is complete.

**Starts.** On demand.

**Connected with.** Firmware updates for Apple accessories, Bluetooth accessories.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0.06 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 52 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 to 2.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 15, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.uarp.asset.personalization.complete`, `com.apple.uarp.endpoint.control`, `com.apple.uarp.endpoint.transport`.

<details><summary>All 15 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.corespeech.corespeechservices`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.corespeech.xpc`
- `com.apple.private.osanalytics.write-logs.allow`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.ts.geoservices`
- `com.apple.softwareupdatesso.tokenaccessallowed`
- `com.apple.uarpassetmanager.uarp`

</details>

## launchd jobs

- `com.apple.uarpd` (daemon): `/System/Library/LaunchDaemons/com.apple.uarpd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [CVE-2026-86924: A Bluetooth Heap Overflow in uarpd](https://www.mzamat.io/blog/cve-2026-86924-bluetooth-uarp-heap-overflow/) (mzamat.io, 2026-09-15): The credited researcher explains the flaw, its limits and the fixed releases.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about uarpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uarpd%3A%20&process=uarpd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uarpd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
