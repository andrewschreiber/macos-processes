---
name: "askpermissiond"
summary: "Probably handles family approval requests, such as Ask to Buy, where a child asks a parent to approve an App Store purchase or download."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AskPermission.framework/Versions/A/Resources/askpermissiond"
kind: agent
launchd_labels: ["com.apple.askpermissiond"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# askpermissiond

Probably handles family approval requests, such as Ask to Buy, where a child asks a parent to approve an App Store purchase or download.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | Ask to Buy, Family Sharing, App Store |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about askpermissiond](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22askpermissiond%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=askpermissiond%3A%20&process=askpermissiond) |

## What it does

It is a launchd agent in Apple's private AskPermission framework that runs as the logged-in user and starts at load. Its entitlements cover Apple accounts, Family Sharing data, media services, push notifications and AskTo message bubbles, but no Apple page found describes it by name.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.askpermissiond"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AskPermission.framework/Versions/A/Resources/askpermissiond`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 260 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Ask to Buy requests and approval notifications would probably stop on this Mac. (inferred)

**Supported way to turn it off.** System Settings \> Family \> child's name \> Apps & Websites \> Restrictions \> Ask to Buy \> Require Purchase Approval. This controls the feature, not the process. In some locations it cannot be turned off for a child under 18.

## Why it gets busy

- Probably a child's purchase or download request, or a parent's reply. (inferred)

## What you can do

- If Ask to Buy requests do not arrive, confirm that the child is signed in with their own Child Account and that it is in your Family Sharing group. **Risk:** Checking changes nothing. Signing in to a different Apple Account can change which purchases and synced data appear. ([documented](https://support.apple.com/en-us/ht203025))
- Make sure the child's contacts include the family organizer or a parent/guardian, and that the child's contact card has the correct name and account address. **Risk:** Low; only edits contact cards. ([documented](https://support.apple.com/en-us/ht203025))
- If the parent's device has Focus on, check that it allows time-sensitive notifications, or turn Focus off as a test. **Risk:** Other notifications held back by Focus can appear. ([documented](https://support.apple.com/en-us/ht203025))
- Look for a missed request in Messages. If it was dismissed or not approved within 24 hours, have the child ask again. **Risk:** None to the Mac. Approval lets the purchase or download proceed. ([documented](https://support.apple.com/105055))

## What it can reach

- **Entitlements:** 15, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.askpermission`, `com.apple.askpermissiond`, `com.apple.usernotifications.delegate.com.apple.askpermission.notifications`.
- **Network:** Probably Apple's push notification, account and media services, judging by its entitlements and push Mach service. One user listed it in 2023 among macOS services that tried to access the internet. No host list was found.

<details><summary>All entitlements</summary>

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.aps-connection-initiate`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.asktod`, `com.apple.asktod.updateMessageBubble`, `com.apple.authkit.client.private`, `com.apple.familycircle.agent`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.biome.read-write`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.springboard-services`

</details>

## launchd jobs

- `com.apple.askpermissiond` (agent): `/System/Library/LaunchAgents/com.apple.askpermissiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss askpermissiond

Seen it use too much CPU, or know what is missing here? [Open an issue about askpermissiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=askpermissiond%3A%20&process=askpermissiond) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22askpermissiond%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/askpermissiond.md)
