---
name: "ManagedClientAgent"
summary: "Handles device enrollment and notifications for ManagedClient, which applies device management in macOS, in the logged-in user's session."
summary_basis: documented
path: "/System/Library/CoreServices/ManagedClient.app/Contents/Resources/ManagedClientAgent"
kind: agent
launchd_labels: ["com.apple.ManagedClientAgent.agent","com.apple.ManagedClientAgent.enrollagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ManagedClientAgent

Handles device enrollment and notifications for ManagedClient, which applies device management in macOS, in the logged-in user's session.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand, on a schedule |
| Connected with | Automated Device Enrollment, Device management (MDM), Password policy notifications on managed Macs |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ManagedClientAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedClientAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedClientAgent%3A%20&process=ManagedClientAgent) |

## What it does

Two launchd agents start it: a general one and one named for enrollment. The general agent registers the notification service for com.apple.ManagedClient.PasscodeUserNotification2. An admin blog ties that identifier to the notice that a new password policy has reached the Mac. Apple's man page says not to run the process by hand.

**History.** The man page, dated January 3, 2017, was already in macOS 10.14 Mojave.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ManagedClient.agent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ManagedClient.app/Contents/Resources/ManagedClientAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Prompts to enroll an organization's Mac would probably not work correctly. (inferred)
- The new password policy notice would probably not appear or respond. (inferred)

## What you can do

- If an organization's Mac keeps asking to enroll, complete the enrollment; macOS 13.5 or earlier needs a local administrator name and password. **Risk:** The organization will manage the Mac. On macOS 14 or later, the full-screen prompt can be postponed only once, for eight hours. ([documented](https://support.apple.com/guide/deployment/about-device-supervision-dep1d89f0bff/1/web/1.0))
- If users miss the password policy notice, deploy a notification settings profile for com.apple.ManagedClient.PasscodeUserNotification2 with AlertType 2, which keeps it on screen until dismissed. **Risk:** Only the notice changes; the new policy still applies and may still require a password change. ([reported](https://applefreakz.de/2025/01/29/configure-notification-settings-for-password.html))

## What it can reach

- **Entitlements:** 10, among them credentials and keys (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.ManagedClient.PasscodeUserNotification2`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.config.set`, `com.apple.private.applecredentialmanager.contextdataextendedmaxage.allow`

**Network and iCloud:** `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.ManagedClient.cloudconfigurationd-access`, `com.apple.managedconfiguration.teslad-access`, `com.apple.private.accounts.allaccounts`, `com.apple.private.managedclient.mdmclient-private`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## Management profile keys

- `com.apple.notificationsettings: NotificationSettings`: Sets how notifications appear for each bundle identifier. ([source](https://developer.apple.com/documentation/devicemanagement/notifications))

## launchd jobs

- `com.apple.ManagedClientAgent.agent` (agent): `/System/Library/LaunchAgents/com.apple.ManagedClientAgent.agent.plist`
- `com.apple.ManagedClientAgent.enrollagent` (agent): `/System/Library/LaunchAgents/com.apple.ManagedClientAgent.enrollagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Configure notification settings for Password Policy Updated notification on macOS 14.x and above](https://applefreakz.de/2025/01/29/configure-notification-settings-for-password.html) (applefreakz.de, 2025-01-29): Explains the password policy notice and gives the full profile settings to keep it on screen.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss ManagedClientAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ManagedClientAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedClientAgent%3A%20&process=ManagedClientAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedClientAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedclientagent.md)
