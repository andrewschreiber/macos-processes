---
name: "SSMenuAgent"
summary: "Shows the Screen Sharing menu bar item, which signals that someone is viewing or controlling this Mac remotely."
summary_basis: reported
path: "/System/Library/CoreServices/RemoteManagement/SSMenuAgent.app/Contents/MacOS/SSMenuAgent"
kind: agent
launchd_labels: ["com.apple.screensharing.menuextra"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SSMenuAgent

Shows the Screen Sharing menu bar item, which signals that someone is viewing or controlling this Mac remotely.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/ssmenuagent)

## Why it gets busy

- A management tool blocks or kills it. Admins on macOS 12 saw it relaunch repeatedly, with the menu bar icon reappearing. ([community.jamf.com](https://community.jamf.com/general-discussions-2/macos-monterey-your-screen-is-being-observed-lockscreen-has-evolved-to-a-menu-bar-notification-25679), reported)

**Normal or not?** On macOS 12, an admin reported that the icon appears during a remote session and stays until sharing stops. If you do not expect a session, check who has access in Sharing settings.

## What you can do

- If the icon keeps reappearing or Remote Desktop is unreliable, remove any management rule, such as Jamf Restricted Software, that blocks SSMenuAgent. **Risk:** The screen sharing notice returns. Some admins needed a restart to restore remote access after a block. ([community.jamf.com](https://community.jamf.com/general-discussions-2/macos-monterey-your-screen-is-being-observed-lockscreen-has-evolved-to-a-menu-bar-notification-25679), reported)
- If nobody should view this Mac remotely, turn off Screen Sharing, and Remote Management if it is on, in System Settings \> General \> Sharing. **Risk:** Other people and admins can no longer connect to this Mac's screen with these services. On a work Mac, ask IT first. ([support.apple.com](https://support.apple.com/guide/mac-help/turn-screen-sharing-on-or-off-mh11848/mac), documented)

## Is SSMenuAgent a virus?

The genuine SSMenuAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SSMenuAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/SSMenuAgent.app/Contents/MacOS/SSMenuAgent`.

## Can I disable SSMenuAgent?

- Apple Remote Desktop access can become unreliable or stop working, as several admins saw after blocking the process. ([community.jamf.com](https://community.jamf.com/general-discussions-2/macos-monterey-your-screen-is-being-observed-lockscreen-has-evolved-to-a-menu-bar-notification-25679), reported)
- The user probably loses the menu bar sign of remote viewing or control. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing: turn off Screen Sharing and Remote Management. This turns off remote viewing itself. No source found describes a supported switch for only the notice.

## What does SSMenuAgent do?

The launchd agent com.apple.screensharing.menuextra starts it as the logged-in user, from the RemoteManagement folder that holds Apple's remote management tools. Its entitlements also cover contacts, notification alerts and screen sharing invitations, so it probably has a part in invitations too.

**Starts.** On demand.

**Connected with.** Screen Sharing, Remote Management, Apple Remote Desktop, Menu bar.

**History.** Admins discussed it in January 2022, on macOS 12. One admin reported that macOS 12.3 dropped the remote control pop-up and kept only the menu bar icon.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 21, among them private user data (3), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.screensharing.menuextra`.
- **Network:** Its entitlements allow outgoing connections and use of Apple's private identity and messaging services (IDS). No source found says which servers it contacts or when.

<details><summary>All 21 entitlements</summary>

**Private user data**

- `com.apple.private.contactsui`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Network and iCloud**

- `com.apple.private.ids.identityservicesd`
- `com.apple.private.ids.idquery-cache`
- `com.apple.private.ids.idsquery`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.session`
- `com.apple.private.ids.session-private`
- `com.apple.security.network.client`

**Other**

- `com.apple.private.notificationcenterui.alerts`
- `com.apple.private.screensharing.viewInvitation`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.temporary-exception.apple-events`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.files.home-relative-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.screensharing.menuextra` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.screensharing.menuextra.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macOS Monterey - "Your screen is being observed" lockscreen has evolved to a menu bar notification](https://community.jamf.com/general-discussions-2/macos-monterey-your-screen-is-being-observed-lockscreen-has-evolved-to-a-menu-bar-notification-25679) (Jamf Nation Community, 2021-10-20): Several admins describe the notice, attempts to block SSMenuAgent, and the resulting remote access problems.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about SSMenuAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SSMenuAgent%3A%20&process=SSMenuAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SSMenuAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
