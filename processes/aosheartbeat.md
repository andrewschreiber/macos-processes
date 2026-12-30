---
name: "AOSHeartbeat"
summary: "Probably a small helper that periodically checks in for the logged-in user's Apple Account or iCloud account. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AOSKit.framework/Helpers/AOSHeartbeat.app/Contents/MacOS/AOSHeartbeat"
kind: agent
launchd_labels: ["com.apple.AOSHeartbeat"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AOSHeartbeat

Probably a small helper that periodically checks in for the logged-in user's Apple Account or iCloud account. Apple does not document it.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/aosheartbeat)

## Why it gets busy

- The scheduled background activity com.apple.AOSHeartbeat.daily, listed among the user activities in macOS 10.15.7. The name suggests one daily run, but the source gives no interval. ([eclecticlight.co](https://eclecticlight.co/2020/10/19/background-activity-scheduling-with-cts-in-catalina/), reported)

## Is AOSHeartbeat a virus?

The genuine AOSHeartbeat is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AOSHeartbeat"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AOSKit.framework/Helpers/AOSHeartbeat.app/Contents/MacOS/AOSHeartbeat`.

## What does AOSHeartbeat do?

A launchd agent runs this app bundle from Apple's private AOSKit framework. Its one listed entitlement, com.apple.private.iaaccounts, suggests that it works with account data, but no source found says what it checks or sends.

**Starts.** On demand.

**History.** Its daily activity appears in a macOS Sierra 10.12.5 startup log from 2017 and a macOS Catalina 10.15.7 activity list from 2020. No source found says when it first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.iaaccounts`

</details>

## launchd jobs

- `com.apple.AOSHeartbeat` (agent): `/System/Library/LaunchAgents/com.apple.AOSHeartbeat.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AOSHeartbeat](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AOSHeartbeat%3A%20&process=AOSHeartbeat) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AOSHeartbeat%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
