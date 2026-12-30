---
name: "useractivityd"
summary: "Probably handles Handoff and Universal Clipboard, passing user activities and clipboard content between a person's Apple devices."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/UserActivity.framework/Agents/useractivityd"
kind: agent
launchd_labels: ["com.apple.coreservices.useractivityd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# useractivityd

Probably handles Handoff and Universal Clipboard, passing user activities and clipboard content between a person's Apple devices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Handoff, Universal Clipboard, AirDrop & Continuity settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about useractivityd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22useractivityd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=useractivityd%3A%20&process=useractivityd) |

## What it does

A launchd agent running as the logged-in user, with Mach services for user activities, a shared pasteboard and best app suggestions. User logs show it handling Universal Clipboard messages with sharingd, and a developer says it routes incoming Handoff activities to the right app.

**History.** A 2014 admin script used the preference name com.apple.coreservices.lsuseractivityd; a 2017 script for macOS Sierra used com.apple.coreservices.useractivityd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreservices.useractivityd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UserActivity.framework/Agents/useractivityd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 6 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Handoff with other Apple devices would probably stop. (inferred)
- Universal Clipboard would probably stop. (inferred)

**Supported way to turn it off.** System Settings \> General \> AirDrop & Continuity \> Allow Handoff between this Mac and your iCloud devices

## Why it gets busy

- A user reported CPU use swinging between about 200 and 340 percent; we found no confirmed cause. ([reported](https://web.archive.org/web/20261116104012/https://discussions.apple.com/thread/253939889), not rechecked)
- A user reported memory use growing to about 7 GB; quitting the process helped only briefly. ([reported](https://web.archive.org/web/20261116222419/https://discussions.apple.com/thread/7452214), not rechecked)

## What you can do

- If only iPhone to Mac copying fails, restart the iPhone. One user on iOS 27 and macOS 27 reported that restarting useractivityd on the Mac did not help. **Risk:** The fault can return. One user said an iOS 27.2 beta seemed to fix it; another still had it on iOS 27.2. Apple did not confirm a fix. ([reported](https://developer.apple.com/forums/thread/845422))
- If Universal Clipboard fails, run: defaults read com.apple.coreservices.useractivityd. If ClipboardSharingEnabled is 0, run: defaults write com.apple.coreservices.useractivityd ClipboardSharingEnabled 1. Then restart the Mac. **Risk:** Apple does not document this key. Clipboard sharing may be unwanted on a managed Mac. It worked for one user on a 13.4 beta and failed for another on macOS 27. ([reported](https://developer.apple.com/forums/thread/727894), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access), iCloud files.
- **Entitlements:** 24, among them private user data (1), credentials and keys (1), kernel and hardware (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.coreservices.lsbestappsuggestionmanager.xpc`, `com.apple.coreservices.lsuseractivity.simulatorsupport`, `com.apple.coreservices.lsuseractivityadministration.xpc`.
- **Network:** Apple says Handoff uses Bluetooth Low Energy, sometimes the Apple Push Notification service, and Wi-Fi with TLS for larger data. Universal Clipboard uses Handoff. Apple does not say which process makes each connection.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.iokit.powerdxpc`, `com.apple.private.driverkit.driver-access`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.icloud-services`

**Other:** `application-identifier`, `com.apple.PowerManagement.control`, `com.apple.backboardd.lastUserEventTime`, `com.apple.bluetooth.system`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.private.associated-domains`, `com.apple.private.librarian.container-proxy`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sharing.activity-advertiser`, `com.apple.runningboard.assertions.useractivityd`, `com.apple.security.application-groups`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.system.powermanagement.useractivity`, `com.apple.wlan.authentication`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Preferences/com.apple.coreservices.useractivityd.plist`: Preferences. Users report the key ClipboardSharingEnabled here. It can be absent. ([source](https://web.archive.org/web/20261119134932/https://discussions.apple.com/thread/256206410))
- `~/Library/Preferences/ByHost/com.apple.coreservices.useractivityd.<hardware UUID>.plist`: Per-host preferences. Admins report both Handoff keys here. The page shows a UUID only in the lsuseractivityd file name. ([source](https://community.jamf.com/general-discussions-2/a-script-to-disable-handoff-26947))

## Management profile keys

- `allowActivityContinuation`: In the Restrictions payload (com.apple.applicationaccess), false disables activity continuation (Handoff). For macOS 10.15 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.coreservices.useractivityd` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.coreservices.useractivityd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Universal Clipboard iPhone to Mac stops working until iPhone restart (FB24740548)](https://developer.apple.com/forums/thread/845422) (Apple Developer Forums, 2026-09): Compares useractivityd and sharingd logs when Universal Clipboard works and fails.
2. [A Script to Disable Handoff](https://community.jamf.com/general-discussions-2/a-script-to-disable-handoff-26947) (Jamf Nation Community, 2014-11-11): Admins compare scripts and a profile for turning Handoff off, with mixed results across macOS versions.
3. [Universal Clipboard broken - MacOS beta 13.4](https://developer.apple.com/forums/thread/727894) (Apple Developer Forums, 2023-04): Short report that writing the clipboard key and restarting restored Universal Clipboard.
4. [Handoff Guard](https://github.com/alexdonh/handoff-guard) (GitHub): A third-party tool that turns Handoff off for users not at the screen, restarting useractivityd to apply it.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss useractivityd

Seen it use too much CPU, or know what is missing here? [Open an issue about useractivityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=useractivityd%3A%20&process=useractivityd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22useractivityd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/useractivityd.md)
