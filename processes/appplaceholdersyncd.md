---
name: "appplaceholdersyncd"
summary: "Syncs basic app information between your devices so your Mac can show icons of apps installed on the others."
summary_basis: documented
path: "/System/Library/CoreServices/appplaceholdersyncd"
kind: agent
launchd_labels: ["com.apple.appplaceholdersyncd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appplaceholdersyncd

Syncs basic app information between your devices so your Mac can show icons of apps installed on the others.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/appplaceholdersyncd)

## Is appplaceholdersyncd a virus?

The genuine appplaceholdersyncd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appplaceholdersyncd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/appplaceholdersyncd`.

## Can I disable appplaceholdersyncd?

- Icons of apps on your other devices may be missing or out of date. (inferred)
- The list of iPhone apps in the Mac's notification settings may be empty. One user on macOS 27.3 linked this to the agent holding no app placeholders. Apple has not confirmed the cause. ([forums.macrumors.com](https://forums.macrumors.com/threads/iphone-notification-app-list-keeps-disappearing-even-after-factory-resets-and-updating-both-devices-to-27-3.2496712/), reported, not rechecked)

## What does appplaceholdersyncd do?

Apple's man page says it syncs a minimally sized "placeholder" for each app, not the app itself, with enough information to register it with LaunchServices and draw its icon. It is a launchd agent for the logged-in user, starts at load, and its entitlements show it is a data provider for Apple's private replicator system.

**Starts.** At login.

**Connected with.** Icons of apps installed on your other devices.

**History.** The man page is dated February 1, 2024.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 11, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.appplaceholdersync`.

<details><summary>All 11 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`

**Other**

- `com.apple.appplaceholdersyncd.replicatorclient`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.replicator.dataProvider`
- `com.apple.private.replicator.stateCapturer`
- `com.apple.private.security.daemon-container`
- `com.apple.private.sharing.unlock-manager`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `platform-application`

</details>

## launchd jobs

- `com.apple.appplaceholdersyncd` (agent): `/System/Library/LaunchAgents/com.apple.appplaceholdersyncd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about appplaceholdersyncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appplaceholdersyncd%3A%20&process=appplaceholdersyncd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appplaceholdersyncd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
