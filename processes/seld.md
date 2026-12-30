---
name: "seld"
summary: "Manages the Secure Element, the certified chip holding Apple Pay payment credentials, and talks to the trusted service manager."
summary_basis: documented
path: "/usr/libexec/seld"
kind: daemon
launchd_labels: ["com.apple.seld"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# seld

Manages the Secure Element, the certified chip holding Apple Pay payment credentials, and talks to the trusted service manager.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_applepay

[Web page with charts](https://usesour.com/docs/macos/seld)

## Why it gets busy

- Probably when a card is added to, changed in or removed from Apple Pay, which changes what the Secure Element stores. (inferred)
- Probably when an Apple push message arrives for it, given its push Mach service and entitlements. (inferred)

## Is seld a virus?

The genuine seld is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.seld"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/seld`.

## Can I disable seld?

- Probably Apple Pay card setup and management on this Mac. (inferred)

## What does seld do?

launchd runs seld as a system daemon under the \_applepay account, with entitlements for the NFC daemon's hardware manager and Secure Element sessions. Apple's man page says it should not be invoked directly.

**Starts.** On demand.

**Connected with.** Apple Pay, Wallet & Apple Pay in System Settings.

**History.** The man page, dated November 2016, has the same description in macOS Mojave and macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 12, among them Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.seld.aps`, `com.apple.seld.tsmmanager`.
- **Network:** It contacts the trusted service manager, per the man page, and uses Apple push notifications, per its entitlements and Mach services. No source found lists the exact hosts.

<details><summary>All 12 entitlements</summary>

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.nearby`

**Other**

- `com.apple.developer.hardened-process`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.se`
- `com.apple.private.power.notifications`
- `com.apple.private.stockholm.allow`
- `com.apple.security.system-groups`

</details>

## launchd jobs

- `com.apple.seld` (daemon): `/System/Library/LaunchDaemons/com.apple.seld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Apple Pay component security](https://support.apple.com/guide/security/sec2561eb018/web) (support.apple.com, 2022-05-13): Explains the Secure Element, NFC controller and Apple Pay servers, but does not name seld.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about seld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seld%3A%20&process=seld) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seld%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
