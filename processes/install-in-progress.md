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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Software Update, Background software installs, Restart and shutdown |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about Install in Progress](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Install%20in%20Progress%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Install%20in%20Progress%3A%20&process=Install%20in%20Progress) |

## What it does

A launchd agent starts it as the logged-in user. Its private entitlement for a connection to system\_installd, and its links to PackageKit and SoftwareUpdate, suggest that it reports on installs by other processes and does not install packages itself.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PackageUIKit.Install-in-Progress"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Install in Progress.app/Contents/MacOS/Install in Progress`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the messages to wait for an install, and that a restart is okay again, would not appear. (inferred)

## Why it gets busy

- The user tries to restart during an install. The app contains the message "Your computer can't be restarted now, because software is being installed." ([reported](https://talk.tidbits.com/t/install-in-progress-app-what-is-it/25072))
- Automatic updates may install software in the background. One user saw the app when Microsoft AutoUpdate had run, but the link was not proven. ([reported](https://talk.tidbits.com/t/install-in-progress-app-what-is-it/25072))

**Normal or not?** Its completion message is "The install is complete. It is okay to restart your computer now." The genuine app is in /System/Library/CoreServices, but a similar window is not proof, because other apps can imitate system messages.

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.system_installd.connection`

</details>

## launchd jobs

- `com.apple.PackageUIKit.InstallStatus` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.PackageUIKit.InstallStatus.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Install in Progress App, what is it?](https://talk.tidbits.com/t/install-in-progress-app-what-is-it/25072) (TidBITS Talk, 2023-10-26): Lists messages stored in the app and discusses whether such a window can be trusted.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss Install in Progress

Seen it use too much CPU, or know what is missing here? [Open an issue about Install in Progress](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Install%20in%20Progress%3A%20&process=Install%20in%20Progress) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Install%20in%20Progress%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/install-in-progress.md)
