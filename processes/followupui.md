---
name: "FollowUpUI"
summary: "Probably shows the windows for CoreFollowUp, Apple's private framework behind follow-up prompts such as \"Verify your Apple ID\"."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreFollowUp.framework/Versions/A/Resources/FollowUpUI.app/Contents/MacOS/FollowUpUI"
kind: agent
launchd_labels: ["com.apple.FollowUpUI"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FollowUpUI

Probably shows the windows for CoreFollowUp, Apple's private framework behind follow-up prompts such as "Verify your Apple ID".

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Account prompts, Follow-up notifications, System Settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about FollowUpUI](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FollowUpUI%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FollowUpUI%3A%20&process=FollowUpUI) |

## What it does

A launchd agent runs it as the logged-in user and offers the Mach service com.apple.corefollowup.uihelper, while a separate daemon, followupd, takes requests from other system components. It links MapKit and holds a Maps entitlement, so some windows probably show a map, but no source found confirms this.

**History.** No source found says when it first appeared. Security researcher Guilherme Rambo reports that macOS 12.3 made followupd accept only clients with the com.apple.private.followup entitlement, which FollowUpUI holds.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FollowUpUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreFollowUp.framework/Versions/A/Resources/FollowUpUI.app/Contents/MacOS/FollowUpUI`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.corefollowup.uihelper`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.authkit.client.internal`, `com.apple.developer.maps`, `com.apple.private.followup`

</details>

## launchd jobs

- `com.apple.FollowUpUI` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.FollowUpUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How a macOS bug could have allowed for a serious phishing attack against users](https://www.rambo.codes/posts/2022-03-15-how-a-macos-bug-could-have-allowed-for-a-serious-phishing-attack-against-users) (rambo.codes, 2022-03-15): Explains CoreFollowUp, its daemon and how macOS 12.3 fixed spoofed prompts. Does not name FollowUpUI.
2. [J's Entitlement DataBase: com.apple.private.followup](https://newosxbook.com/ent.php?ent=com.apple.private.followup&osVer=MacOS18) (newosxbook.com): Lists system programs with the same entitlement, including Apple Account, Family and software update components.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FollowUpUI

Seen it use too much CPU, or know what is missing here? [Open an issue about FollowUpUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FollowUpUI%3A%20&process=FollowUpUI) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FollowUpUI%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/followupui.md)
