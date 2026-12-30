---
name: "SSInvitationAgent"
summary: "Apple's Screen Sharing Invitation Agent tells the logged-in user that someone has asked to view the screen."
summary_basis: documented
path: "/System/Library/CoreServices/RemoteManagement/ScreensharingAgent.bundle/Contents/Support/SSInvitationAgent.app/Contents/MacOS/SSInvitationAgent"
kind: agent
launchd_labels: ["com.apple.ssinvitationagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SSInvitationAgent

Apple's Screen Sharing Invitation Agent tells the logged-in user that someone has asked to view the screen.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen sharing in Messages, Screen Sharing app |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about SSInvitationAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SSInvitationAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SSInvitationAgent%3A%20&process=SSInvitationAgent) |

## What it does

This launchd agent sits inside Apple's ScreensharingAgent bundle and offers two services, for invitations to share and to view a screen. Its entitlements also cover notifications, contacts, and the microphone, and Apple's man page says not to run it directly.

**History.** Its man page is dated November 10, 2016, and the macOS Mojave copy has the same date and description.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ssinvitationagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/ScreensharingAgent.bundle/Contents/Support/SSInvitationAgent.app/Contents/MacOS/SSInvitationAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Notices about incoming requests to view or share the screen, such as those from Messages, would probably not appear. (inferred)

## What you can do

- If Respondus LockDown Browser says you must close SSInvitationAgent, quit LockDown Browser, sign out of Messages, and quit it and other messaging apps. In Activity Monitor, quit SSInvitationAgent and SSMenuAgent, then reopen LockDown Browser. **Risk:** No messages on this Mac until you sign in again. Quitting the agents may end a screen sharing session or lose a waiting invitation, and may need repeating. ([reported](https://uca.teamdynamix.com/TDClient/1923/Portal/KB/PrintArticle?ID=172598))
- If one person sends unwanted screen sharing invitations, hold the pointer over Decline in the invitation, click the menu button, then click Block User. **Risk:** That person can no longer send you these invitations, so check who it is first. ([documented](https://support.apple.com/en-au/guide/messages/icht11883/26.0/mac/27))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 49, among them private user data (3), security controls (1), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** `com.apple.screensharing.ShareScreenInvitation`, `com.apple.screensharing.ViewInvitation`.
- **Network:** Probably exchanges invitations through Apple's identity and push messaging services, inferred from its entitlements, which also allow incoming and outgoing connections. No source found lists its hosts or ports.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contactsui`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Security controls:** `com.apple.private.endpoint-security.submit.screensharing`

**Network and iCloud:** `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.firewall`, `com.apple.private.ids.identityservicesd`, `com.apple.private.ids.idquery-cache`, `com.apple.private.ids.idsquery`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.session`, `com.apple.private.ids.session-private`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `com.apple.accounts.inactive.fullaccess`, `com.apple.bluetooth.system`, `com.apple.developer.hardened-process`, `com.apple.developer.notificationcenter-identifiers`, `com.apple.private.DFRSystemModalPresentation`, `com.apple.private.ac`, `com.apple.private.accounts.allaccounts`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.clouddocs.storage-management`, `com.apple.private.communicationsfilter`, `com.apple.private.donotdisturb.modeconfiguration.request.client-identifiers`, `com.apple.private.donotdisturb.settings.request.client`, `com.apple.private.donotdisturb.state.request.client-identifiers`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.notificationcenter-system`, `com.apple.private.notificationcenterui.alerts`, `com.apple.private.safeview.livemonitoring`, `com.apple.private.screensharing.screenControl`, `com.apple.private.screensharing.xpcaccepted`, `com.apple.private.secure-apsclient`, `com.apple.private.secure-apsclientv2`, `com.apple.private.suggestions`, `com.apple.screensharing.MessagesAgent`, `com.apple.security.app-sandbox`, `com.apple.security.device.microphone`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.telephonyutilities.callservicesd`, `com.apple.timed`, `com.apple.videoconference.allow-conferencing`

</details>

## launchd jobs

- `com.apple.ssinvitationagent` (agent): `/System/Library/LaunchAgents/com.apple.SSInvitationAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Respondus - Error "SSInvitationAgent Error" on Mac](https://tdx.msu.edu/TDClient/32/Portal/KB/PrintArticle?ID=1635) (Michigan State University, 2026-10-27): Steps for the same LockDown Browser error, revised recently.
2. [You must close SSInvitationAgent in a Mac](https://uca.teamdynamix.com/TDClient/1923/Portal/KB/PrintArticle?ID=172598) (University of Central Arkansas, 2026-04-23): Explains why LockDown Browser names this process and gives the full steps.
3. [Respondus Mac "SSInvitationAgent" Error](https://services.gvsu.edu/TDClient/60/Portal/KB/ArticleDet?ID=24928) (Grand Valley State University): Says the error appears while LockDown Browser starts up.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss SSInvitationAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SSInvitationAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SSInvitationAgent%3A%20&process=SSInvitationAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SSInvitationAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ssinvitationagent.md)
