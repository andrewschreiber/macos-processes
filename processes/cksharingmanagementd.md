---
name: "cksharingmanagementd"
summary: "Apple's daemon for CloudKit Sharing Participant Management; CloudKit sharing lets people share an app's iCloud data with other iCloud users."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CKSharingManagementDaemon.framework/Support/cksharingmanagementd"
kind: agent
launchd_labels: ["com.apple.cksharingmanagementd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cksharingmanagementd

Apple's daemon for CloudKit Sharing Participant Management; CloudKit sharing lets people share an app's iCloud data with other iCloud users.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apps that share iCloud data through CloudKit |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about cksharingmanagementd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cksharingmanagementd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cksharingmanagementd%3A%20&process=cksharingmanagementd) |

## What it does

It is a launchd agent run as the logged-in user, not root; its man page says it takes no arguments and users should not launch it manually. Its Mach service name ending in "idswake" and its entitlements suggest that a message from Apple's servers can wake it, but Apple does not describe this.

**History.** The man page says it first appeared in macOS 27.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cksharingmanagementd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CKSharingManagementDaemon.framework/Support/cksharingmanagementd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably managing participants in CloudKit shares; Apple does not say which apps or actions depend on it. (inferred)

## What it can reach

- **Entitlements:** 29, among them credentials and keys (1), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.cksharingmanagementd`, `com.apple.cksharingmanagementd.testing`, `com.apple.private.alloy.cloudkit.sharing.management-idswake`.
- **Network:** Its entitlements allow outgoing connections, CloudKit access and Apple's private IDS messaging. It probably talks to Apple's iCloud and messaging servers, but no source lists the exact hosts.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.alloy.cloudkit.sharing.management-idswake`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.participant-pii`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.sharing.manager`, `com.apple.private.cloudkit.sharingmanagement.client`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `com.apple.runningboard.launchprocess`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.ts.daemon-container`, `platform-application`

</details>

## launchd jobs

- `com.apple.cksharingmanagementd` (agent): `/System/Library/LaunchAgents/com.apple.cksharingmanagementd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss cksharingmanagementd

Seen it use too much CPU, or know what is missing here? [Open an issue about cksharingmanagementd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cksharingmanagementd%3A%20&process=cksharingmanagementd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cksharingmanagementd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cksharingmanagementd.md)
