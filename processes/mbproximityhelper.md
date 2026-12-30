---
name: "mbproximityhelper"
summary: "Probably a Setup Assistant helper that detects a nearby Apple device over Bluetooth and shows a notification. Apple does not document it."
summary_basis: inferred
path: "/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbproximityhelper.app/Contents/MacOS/mbproximityhelper"
kind: agent
launchd_labels: ["com.apple.mbproximityhelper"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mbproximityhelper

Probably a Setup Assistant helper that detects a nearby Apple device over Bluetooth and shows a notification. Apple does not document it.

macOS 14, 15, 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mbproximityhelper)

## Is mbproximityhelper a virus?

The genuine mbproximityhelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbproximityhelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbproximityhelper.app/Contents/MacOS/mbproximityhelper`.

## What does mbproximityhelper do?

A launchd agent runs this Apple app bundle, stored inside Setup Assistant, as the logged-in user; it links CoreBluetooth and UserNotifications and has system Bluetooth and private notification entitlements. No source found says which setup step uses it or which devices it looks for.

**Starts.** On demand.

**Connected with.** Setup Assistant.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mbproximityhelper`, `com.apple.usernotifications.delegate.com.apple.mbproximityhelper`.

<details><summary>All 4 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.bluetooth.system`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.mbproximityhelper` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.mbproximityhelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about mbproximityhelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbproximityhelper%3A%20&process=mbproximityhelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbproximityhelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
