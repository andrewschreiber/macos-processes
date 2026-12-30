---
name: "followupd"
summary: "Runs CoreFollowUp, which lets parts of macOS post account and setup reminders, such as \"Verify your Apple ID\", in System Settings."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CoreFollowUp.framework/Versions/A/Support/followupd"
kind: agent
launchd_labels: ["com.apple.followupd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# followupd

Runs CoreFollowUp, which lets parts of macOS post account and setup reminders, such as "Verify your Apple ID", in System Settings.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/followupd)

## Is followupd a virus?

The genuine followupd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.followupd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreFollowUp.framework/Versions/A/Support/followupd`.

## Can I disable followupd?

- Apple's account and setup reminders would probably not appear or update. (inferred)

## What does followupd do?

This launchd agent runs as the logged-in user and is reached through the Mach service com.apple.corefollowup.agent; CoreFollowUp also exists on iOS. According to security researcher Guilherme Rambo, it denies callers without the private entitlement com.apple.private.followup.

**Starts.** On demand.

**Connected with.** System Settings, Apple Account alerts.

**History.** Until macOS 12.3 (March 2022), the daemon did not validate connections, so any app could post a fake alert in System Preferences. Guilherme Rambo reported the flaw in December 2020; macOS 11.3 had a partial fix.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.corefollowup.agent`.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.CoreFollowUp`

**Other**

- `com.apple.private.followup`
- `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.followupd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.followupd.plist`

## Security history

- [CVE-2022-22660](https://support.apple.com/102882), fixed in macOS Monterey 12.3: An app may be able to spoof system notifications and UI. Apple names the component System Preferences, not this process.

## Discussion elsewhere

1. [How a macOS bug could have allowed for a serious phishing attack against users](https://rambo.codes/posts/2022-03-15-how-a-macos-bug-could-have-allowed-for-a-serious-phishing-attack-against-users) (rambo.codes, 2022-03-15): The researcher's account of the flaw, fixes and reporting timeline.
2. [CoreFollowUp Phishing](https://mjtsai.com/blog/2022/03/29/corefollowup-phishing) (mjtsai.com, 2022-03-29): Research excerpts, with links to related macOS security posts.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about followupd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=followupd%3A%20&process=followupd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22followupd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
