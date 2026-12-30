---
name: "AEServer"
summary: "Receives Apple events from other computers, so their scripts can control apps on this Mac. It serves Remote Application Scripting."
summary_basis: documented
path: "/System/Library/Frameworks/CoreServices.framework/Frameworks/AE.framework/Versions/A/Support/AEServer"
kind: daemon
launchd_labels: ["com.apple.AEServer"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AEServer

Receives Apple events from other computers, so their scripts can control apps on this Mac. It serves Remote Application Scripting.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_eppc |
| Starts | On demand |
| Connected with | Remote Application Scripting (Sharing settings), Remote Apple Events (older name of the same setting), AppleScript control of apps on another Mac |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AEServer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AEServer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AEServer%3A%20&process=AEServer) |

## What it does

Its system-wide launchd job, com.apple.AEServer, runs as the \_eppc user rather than as root. The man page lists aeutil and appleeventsd as related tools.

**History.** Its man page is dated January 2017. Apple's guides for macOS 10.13 and 13 called the setting Remote Apple Events; newer ones say Remote Application Scripting.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AEServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Frameworks/AE.framework/Versions/A/Support/AEServer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Scripts on other computers probably cannot send Apple events to this Mac, so they may not control its apps. ([inferred](https://www.unix.com/man-page/mojave/8/aeserver/))

**Supported way to turn it off.** System Settings \> General \> Sharing \> Remote Application Scripting. Command: sudo systemsetup -setremoteappleevents off (the parent process needs Full Disk Access).

## Why it gets busy

- Another computer sends Apple events to this Mac. ([documented](https://www.unix.com/man-page/mojave/8/aeserver/))

**Normal or not?** Remote events are expected only if someone turned on the setting. Unit 42 suggests checking the unified log for subsystem com.apple.appleevents, category eppc, together with network activity on port 3031.

## What you can do

- If remote scripting is not needed, turn off Remote Application Scripting in System Settings \> General \> Sharing. **Risk:** Other computers' scripts can no longer control apps here. ([documented](https://support.apple.com/en-sg/guide/mac-help/mchlp1398/27/mac/27))
- If it is needed, click its Info button in Sharing and set "Allow access for" to "Only these users". **Risk:** Unlisted users can no longer send Apple events here. ([documented](https://support.apple.com/en-sg/guide/mac-help/mchlp1398/27/mac/27))
- For managed Macs, the macOS 26 STIG runs "systemsetup -setremoteappleevents off" and "launchctl disable system/com.apple.AEServer". **Risk:** Remote scripting stops. systemsetup fails unless it or its parent process has Full Disk Access. ([reported](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277102))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.coreservices.appleevents.aeserver`.
- **Listening sockets:** `Listeners`.
- **Network:** Accepts incoming connections from other computers, over the eppc protocol on TCP port 3031 according to Unit 42 and Cisco Talos. Unit 42 says a valid user's name and password are needed.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.appleevents.remote-server`, `com.apple.private.security.clear-library-validation`

</details>

## Management profile keys

- `allowRemoteAppleEventsModification (com.apple.applicationaccess)`: If false, users cannot change the Remote Apple Events setting (macOS 14 or later). It is not described as turning the feature off. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AEServer` (daemon): `/System/Library/LaunchDaemons/com.apple.eppc.plist`

## Security history

- [CVE-2022-22630](https://support.apple.com/en-us/HT213183), fixed in macOS Monterey 12.3: A remote attacker may cause an unexpected app termination or arbitrary code execution. The Zero Day Initiative advisory says the code would run in the context of the AEServer process. Apple names the component AppleEvents, not this process.
- [CVE-2022-22630](https://support.apple.com/en-us/HT213256), fixed in macOS Big Sur 11.6.6: A remote attacker may be able to cause an unexpected app termination or arbitrary code execution. This is the same flaw, fixed for Big Sur. Apple names the component AppleEvents, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [The macOS system must disable Remote Apple Events (V-277102)](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277102) (STIG Viewer, 2026-02-11): Gives the audit command and expected result for checking that the job is disabled on macOS 26.
2. [ZDI-22-1065: Apple macOS Remote Events memory corruption vulnerability](https://www.zerodayinitiative.com/advisories/ZDI-22-1065) (Zero Day Initiative, 2022-08-15): Ties CVE-2022-22630 to AEServer and gives the disclosure timeline.
3. [Bad Apples: Weaponizing native macOS primitives for movement and execution](https://blog.talosintelligence.com/bad-apples-weaponizing-native-macos-primitives-for-movement-and-execution/) (Cisco Talos, 2026-04-21): Explains how attackers misuse the feature, which process trees to watch, and how to harden a fleet.
4. [Send event: errAEPrivilegeError -10004](https://developer.apple.com/forums/thread/725284) (Apple Developer Forums, 2023-02): An Apple engineer suggests why queued replies fail over eppc and advises waiting for the reply.
5. [Lateral Movement on macOS: Unique and Popular Techniques and In-the-Wild Examples](https://unit42.paloaltonetworks.com/unique-popular-techniques-lateral-movement-macos/) (Unit 42, 2024-11-22): Names the unified log subsystem and category for remote Apple events.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss AEServer

Seen it use too much CPU, or know what is missing here? [Open an issue about AEServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AEServer%3A%20&process=AEServer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AEServer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aeserver.md)
