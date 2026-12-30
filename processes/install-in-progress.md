---
name: "Install in Progress"
summary: "Tells the user that software is being installed and the Mac cannot be restarted yet, then when a restart is okay."
summary_basis: reported
path: "/System/Library/CoreServices/Install in Progress.app/Contents/MacOS/Install in Progress"
kind: agent
launchd_labels: ["com.apple.PackageUIKit.InstallStatus"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Install in Progress

Tells the user that software is being installed and the Mac cannot be restarted yet, then when a restart is okay.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/install-in-progress)

## Why it gets busy

- The user tries to restart during an install. The app contains the message "Your computer can't be restarted now, because software is being installed." ([talk.tidbits.com](https://talk.tidbits.com/t/install-in-progress-app-what-is-it/25072), reported)
- Automatic updates may install software in the background. One user saw the app when Microsoft AutoUpdate had run, but the link was not proven. ([talk.tidbits.com](https://talk.tidbits.com/t/install-in-progress-app-what-is-it/25072), reported)

**Normal or not?** Its completion message is "The install is complete. It is okay to restart your computer now." The genuine app is in /System/Library/CoreServices, but a similar window is not proof, because other apps can imitate system messages.

## Is Install in Progress a virus?

The genuine Install in Progress is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.PackageUIKit.Install-in-Progress"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Install in Progress.app/Contents/MacOS/Install in Progress`.

## Can I disable Install in Progress?

- Probably the messages to wait for an install, and that a restart is okay again, would not appear. (inferred)

## What does Install in Progress do?

A launchd agent starts it as the logged-in user. Its private entitlement for a connection to system\_installd, and its links to PackageKit and SoftwareUpdate, suggest that it reports on installs by other processes and does not install packages itself.

**Starts.** On demand.

**Connected with.** Software Update, Background software installs, Restart and shutdown.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.system_installd.connection`

</details>

## launchd jobs

- `com.apple.PackageUIKit.InstallStatus` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.PackageUIKit.InstallStatus.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Install in Progress App, what is it?](https://talk.tidbits.com/t/install-in-progress-app-what-is-it/25072) (TidBITS Talk, 2023-10-26): Lists messages stored in the app and discusses whether such a window can be trusted.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about Install in Progress](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Install%20in%20Progress%3A%20&process=Install%20in%20Progress) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Install%20in%20Progress%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
