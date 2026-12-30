---
name: "RemoteManagementAgent"
summary: "Handles declarative device management for the logged-in user, processing configuration from an organization's management server and reporting status back."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/RemoteManagementAgent"
kind: agent
launchd_labels: ["com.apple.RemoteManagementAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# RemoteManagementAgent

Handles declarative device management for the logged-in user, processing configuration from an organization's management server and reporting status back.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Declarative device management, Device management (MDM) enrollment, Work or school configuration profiles |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about RemoteManagementAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemoteManagementAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemoteManagementAgent%3A%20&process=RemoteManagementAgent) |

## What it does

The per-user counterpart of the system daemon remotemanagementd, it fetches user-channel declarations, which published logs show applying in user scope. Declarations are settings and rules, defined by a device management service, that the Mac works to maintain on its own.

**History.** The man page is dated May 7, 2020. Apple lists the declarative management check-in request as available from macOS 13.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.RemoteManagementAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/RemoteManagementAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.48 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- User-channel declarations would probably not be fetched or updated. (inferred)
- The management server would probably stop receiving the user's declarative status reports. (inferred)

## Why it gets busy

- The agent fetches new or changed declarations for the user. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))
- At start, it runs migration checks on its local database, which took under a second in a macOS Sequoia log. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))
- Status reports are sent when a relevant status item changes, with a full report every 24 hours. ([documented](https://support.apple.com/guide/deployment/depb1bab77f8/web))

**Normal or not?** The log message \\"Last declarations token received matches last one processed; ignoring fetch declaration items\\" means nothing had changed, and is not an error by itself.

## What you can do

- Watch its log during the problem: log stream --predicate 'senderImagePath contains "RemoteManagement.framework"' **Risk:** Read-only, but review the output for organization identifiers before sharing. (documented)

## What it can reach

- **Entitlements:** 33, among them protected system storage (1), credentials and keys (4), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.RemoteManagementAgent`, `com.apple.RemoteManagementAgent.store`, `com.apple.aps.remotemanagementd.http.apns-dev`, `com.apple.aps.remotemanagementd.http.apns-prod`.
- **Network:** It uses HTTP to get configuration from the organization's Remote Management server and send status. Its launchd job also registers production and development Apple push notification services.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.ManagedClient.cloudconfigurationd-access`, `com.apple.appattest.spi`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.duet.activityscheduler.allow`, `com.apple.managedconfiguration.teslad-access`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.eda`, `com.apple.mobileactivationd.spi`, `com.apple.private.AuthorizationServices`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.managedclient.remotemanagement`, `com.apple.private.personas.propagate`, `com.apple.private.remotemanagement.configuration-subscriber-service`, `com.apple.private.rsr-cryptex-access`, `com.apple.private.security.protected-system-container`, `com.apple.security.attestation.access`, `com.apple.usermanagerd.persona.background`, `com.apple.usermanagerd.persona.create`, `com.apple.usermanagerd.persona.delete`, `com.apple.usermanagerd.persona.fetch`, `modify-anchor-certificates`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.RemoteManagementAgent.plist`: The launchd job, per the man page.
- `~/Library/Application Support/com.apple.RemoteManagementAgent/Database/RemoteManagement.sqlite`: Its Core Data database, as seen in a macOS Sequoia log; later versions may differ. ([source](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

## launchd jobs

- `com.apple.RemoteManagementAgent` (agent): `/System/Library/LaunchAgents/com.apple.RemoteManagementAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WDAC for macOS? App Control on macOS 27 with Intune](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/) (intuneirl.com, 2026-10-01): App Control test on macOS 27. Briefly notes when the user agent ignores a system declaration and fetches a user one.
2. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Gives log commands for declarative management and a long sample showing this agent starting.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss RemoteManagementAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about RemoteManagementAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemoteManagementAgent%3A%20&process=RemoteManagementAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemoteManagementAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/remotemanagementagent.md)
