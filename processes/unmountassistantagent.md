---
name: "UnmountAssistantAgent"
summary: "Shows the dialog naming the process that prevents a disk from being ejected, and can offer to force eject it."
summary_basis: documented
path: "/System/Library/CoreServices/UnmountAssistantAgent.app/Contents/MacOS/UnmountAssistantAgent"
kind: agent
launchd_labels: ["com.apple.unmountassistant.useragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UnmountAssistantAgent

Shows the dialog naming the process that prevents a disk from being ejected, and can offer to force eject it.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/unmountassistantagent)

## Why it gets busy

- A process is using a disk that you try to eject. ([unix.com](https://www.unix.com/man_page/mojave/8/unmountassistantagent/), documented)

## What you can do

- Quit the app that is using the disk, or close its documents there, then eject again. **Risk:** Apple's page names none, but unsaved changes may be lost. ([support.apple.com](https://support.apple.com/guide/mac-help/eject-a-disk-mac-app-mh27076/mac), documented)
- If another user account is using the disk, log it out, then eject again. **Risk:** Apple's page names none, but that user's unsaved work may be lost. ([support.apple.com](https://support.apple.com/guide/mac-help/eject-a-disk-user-mac-mh27077/mac), documented)
- If the dialog names no blocker, run sudo lsof /Volumes/NAME in Terminal, with your volume's name, to list open files and the commands holding them. **Risk:** Listing changes nothing, but blindly force quitting a listed process can stop something your Mac needs. ([eclecticlight.co](https://eclecticlight.co/2025/01/24/what-to-do-when-macos-wont-let-you-unmount-a-volume/), reported)
- If Spotlight's mds\_stores or mdworker blocks a backup disk, add that volume to Spotlight's privacy list. **Risk:** Spotlight stops indexing that volume until you remove it from the list. ([bombich.com](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed), reported)

## Is UnmountAssistantAgent a virus?

The genuine UnmountAssistantAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.UnmountAssistantAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UnmountAssistantAgent.app/Contents/MacOS/UnmountAssistantAgent`.

## Can I disable UnmountAssistantAgent?

- The dialog naming the blocker and offering a force eject would probably not appear. (inferred)

## What does UnmountAssistantAgent do?

It is a launchd agent that runs as the logged-in user, not as root. According to its man page, it offers a force eject when the user cannot quit the blocking process, and it is not normally the blocker itself.

**Starts.** On demand.

**Connected with.** Ejecting disks, External drives, Force Eject dialog.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.unmountassistant.useragent`.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.unmountassistant.useragent` (agent): `/System/Library/LaunchAgents/com.apple.unmountassistant.useragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Why can't I eject the destination volume after the backup task has completed?](https://bombich.com/kb/ccc5/why-cant-i-eject-destination-volume-after-backup-task-has-completed) (bombich.com, 2021-04-21): Shows how to find this agent's messages in Console, and lists common backup disk blockers.
2. [What to do when macOS won't let you unmount a volume](https://eclecticlight.co/2025/01/24/what-to-do-when-macos-wont-let-you-unmount-a-volume/) (eclecticlight.co, 2025-01-24): Covers the eject failure message without naming the agent, and explains lsof output.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about UnmountAssistantAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UnmountAssistantAgent%3A%20&process=UnmountAssistantAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UnmountAssistantAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
