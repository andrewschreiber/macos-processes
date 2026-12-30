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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AOSHeartbeat](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AOSHeartbeat%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AOSHeartbeat%3A%20&process=AOSHeartbeat) |

## What it does

A launchd agent runs this app bundle from Apple's private AOSKit framework. Its one listed entitlement, com.apple.private.iaaccounts, suggests that it works with account data, but no source found says what it checks or sends.

**History.** Its daily activity appears in a macOS Sierra 10.12.5 startup log from 2017 and a macOS Catalina 10.15.7 activity list from 2020. No source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AOSHeartbeat"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AOSKit.framework/Helpers/AOSHeartbeat.app/Contents/MacOS/AOSHeartbeat`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- The scheduled background activity com.apple.AOSHeartbeat.daily, listed among the user activities in macOS 10.15.7. The name suggests one daily run, but the source gives no interval. ([reported](https://eclecticlight.co/2020/10/19/background-activity-scheduling-with-cts-in-catalina/))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.iaaccounts`

</details>

## launchd jobs

- `com.apple.AOSHeartbeat` (agent): `/System/Library/LaunchAgents/com.apple.AOSHeartbeat.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AOSHeartbeat

Seen it use too much CPU, or know what is missing here? [Open an issue about AOSHeartbeat](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AOSHeartbeat%3A%20&process=AOSHeartbeat) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AOSHeartbeat%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aosheartbeat.md)
