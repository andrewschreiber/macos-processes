---
name: "countryd"
summary: "Estimates the Mac's current country from location, mobile country code and nearby Wi-Fi access points, for other system software."
summary_basis: documented
path: "/usr/libexec/countryd"
kind: daemon
launchd_labels: ["com.apple.countryd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# countryd

Estimates the Mac's current country from location, mobile country code and nearby Wi-Fi access points, for other system software.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Features limited by country or region |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about countryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22countryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=countryd%3A%20&process=countryd) |

## What it does

It caches incoming country codes and combines the Mac's own estimate with those of nearby devices; other software reads the result through RegulatoryDomain.framework. launchd runs it as a root daemon, and the man page says not to start it by hand.

**History.** It first appeared in macOS 13, per the man page, and was also added to iPhones with iOS 16.2, 9to5Mac reported in April 2023.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.countryd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/countryd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Software using RegulatoryDomain.framework would probably get no fresh country estimate. (inferred)
- Region-limited feature checks could probably be affected, as its entitlements let it supply input to eligibilityd. (inferred)

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.
- **Mach services:** `com.apple.StatusKit.local.client-com.apple.countryd`, `com.apple.countryd.update`.
- **Network:** It uses country codes from nearby 802.11d Wi-Fi access points and answers from nearby devices, probably carried by its CompanionLink and Rapport status update entitlements. No internet server is known.

<details><summary>All entitlements</summary>

**Other:** `MachServices`, `com.apple.CompanionLink`, `com.apple.StatusKit.client`, `com.apple.private.eligibilityd.setInput`, `com.apple.rapport.StatusUpdates`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.countryd` (daemon): `/System/Library/LaunchDaemons/com.apple.countryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iOS 16 can restrict features based on location](https://9to5mac.com/2023/04/25/ios-16-restrict-features-based-on-location/) (9to5Mac, 2023-04-25): Early report on countryd in iOS code, its inputs, and its likely use for regulators' rules.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss countryd

Seen it use too much CPU, or know what is missing here? [Open an issue about countryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=countryd%3A%20&process=countryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22countryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/countryd.md)
