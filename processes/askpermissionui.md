---
name: "AskPermissionUI"
summary: "Probably shows the Ask to Buy windows, where a child asks a parent to approve an App Store purchase or download."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AskPermission.framework/Versions/A/Resources/AskPermissionUI.app/Contents/MacOS/AskPermissionUI"
kind: agent
launchd_labels: ["com.apple.AskPermissionUI"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AskPermissionUI

Probably shows the Ask to Buy windows, where a child asks a parent to approve an App Store purchase or download.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Ask to Buy, Family Sharing, App Store |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AskPermissionUI](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AskPermissionUI%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AskPermissionUI%3A%20&process=AskPermissionUI) |

## What it does

launchd runs this app from Apple's private AskPermission framework as an agent for the logged-in user, reachable through the Mach service com.apple.AskPermissionUI. It links StoreKit, AppleMediaServicesUI and AuthKitUI and has entitlements for Apple Accounts and in-app payments, which fits a purchase approval and sign-in screen, but no Apple page naming it was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AskPermissionUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AskPermission.framework/Versions/A/Resources/AskPermissionUI.app/Contents/MacOS/AskPermissionUI`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Ask to Buy windows on this Mac would probably not appear. (inferred)

**Supported way to turn it off.** System Settings \> Family \> the child's name \> Ask To Buy \> Require Purchase Approval controls Ask to Buy, not the process itself. In some regions it cannot be turned off for a child under 18.

## What you can do

- If Ask to Buy requests do not arrive, check that the child uses their own Child Account and has the organizer or a parent in their contacts. **Risk:** Low. Apple's advice covers Ask to Buy and does not name this process. ([documented](https://support.apple.com/en-us/ht203025))
- If the parent uses a Focus, check that it allows time-sensitive notifications, which include Ask to Buy requests. **Risk:** Low. Other time-sensitive notifications may also come through. ([documented](https://support.apple.com/en-us/ht203025))

## What it can reach

- **Entitlements:** 21, among them credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.AskPermissionUI`.
- **Network:** Its entitlements allow outgoing connections, but the servers it contacts are not documented.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `adi-client`, `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.itunesstored.private`, `com.apple.payment.card-on-file`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.bmk.allow`, `com.apple.private.in-app-payments`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.symptom_analytics.query`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.AskPermissionUI` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.AskPermissionUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss AskPermissionUI

Seen it use too much CPU, or know what is missing here? [Open an issue about AskPermissionUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AskPermissionUI%3A%20&process=AskPermissionUI) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AskPermissionUI%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/askpermissionui.md)
