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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Setup Assistant |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mbproximityhelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbproximityhelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbproximityhelper%3A%20&process=mbproximityhelper) |

## What it does

A launchd agent runs this Apple app bundle, stored inside Setup Assistant, as the logged-in user; it links CoreBluetooth and UserNotifications and has system Bluetooth and private notification entitlements. No source found says which setup step uses it or which devices it looks for.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbproximityhelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbproximityhelper.app/Contents/MacOS/mbproximityhelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mbproximityhelper`, `com.apple.usernotifications.delegate.com.apple.mbproximityhelper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.bluetooth.system`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.mbproximityhelper` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.mbproximityhelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mbproximityhelper

Seen it use too much CPU, or know what is missing here? [Open an issue about mbproximityhelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbproximityhelper%3A%20&process=mbproximityhelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbproximityhelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mbproximityhelper.md)
