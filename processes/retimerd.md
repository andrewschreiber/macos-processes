---
name: "retimerd"
summary: "Manages background activities for the Apple Type-C Retimer, a chip in the USB-C signal path of a Mac."
summary_basis: documented
path: "/usr/libexec/retimerd"
kind: daemon
launchd_labels: ["com.apple.retimerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# retimerd

Manages background activities for the Apple Type-C Retimer, a chip in the USB-C signal path of a Mac.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/retimerd)

## Is retimerd a virus?

The genuine retimerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.retimerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/retimerd`.

## What does retimerd do?

A retimer receives a high-speed signal and sends out a fresh copy of it. Retimerd runs as root from a launchd daemon job, and its entitlements let it talk to the AppleTypeCRetimer driver. It also has an entitlement to write system diagnostic logs and links a crash log decoder framework, so it probably collects crash logs from the retimer. Apple's manual page says that it takes no arguments and that users should not launch it manually.

**Starts.** On demand.

**Connected with.** USB-C ports.

**History.** It first appeared in macOS 12.3 and iOS 15.4, per Apple's manual page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.driver.AppleTypeCRetimer.user-access`
- `com.apple.private.osanalytics.write-logs.allow`

</details>

## launchd jobs

- `com.apple.retimerd` (daemon): `/System/Library/LaunchDaemons/com.apple.retimerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about retimerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=retimerd%3A%20&process=retimerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22retimerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
