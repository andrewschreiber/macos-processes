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

| | |
|---|---|
| Kind | daemon |
| Runs as | \_applepay |
| Starts | On demand |
| Connected with | Apple Pay, Wallet & Apple Pay in System Settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about seld](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seld%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seld%3A%20&process=seld) |

## What it does

launchd runs seld as a system daemon under the \_applepay account, with entitlements for the NFC daemon's hardware manager and Secure Element sessions. Apple's man page says it should not be invoked directly.

**History.** The man page, dated November 2016, has the same description in macOS Mojave and macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.seld"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/seld`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Apple Pay card setup and management on this Mac. (inferred)

## Why it gets busy

- Probably when a card is added to, changed in or removed from Apple Pay, which changes what the Secure Element stores. (inferred)
- Probably when an Apple push message arrives for it, given its push Mach service and entitlements. (inferred)

## What it can reach

- **Entitlements:** 12, among them Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.seld.aps`, `com.apple.seld.tsmmanager`.
- **Network:** It contacts the trusted service manager, per the man page, and uses Apple push notifications, per its entitlements and Mach services. No source found lists the exact hosts.

<details><summary>All entitlements</summary>

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.ids.nearby`

**Other:** `com.apple.developer.hardened-process`, `com.apple.duet.activityscheduler.allow`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.se`, `com.apple.private.power.notifications`, `com.apple.private.stockholm.allow`, `com.apple.security.system-groups`

</details>

## launchd jobs

- `com.apple.seld` (daemon): `/System/Library/LaunchDaemons/com.apple.seld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple Pay component security](https://support.apple.com/guide/security/sec2561eb018/web) (support.apple.com, 2022-05-13): Explains the Secure Element, NFC controller and Apple Pay servers, but does not name seld.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss seld

Seen it use too much CPU, or know what is missing here? [Open an issue about seld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seld%3A%20&process=seld) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seld%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/seld.md)
