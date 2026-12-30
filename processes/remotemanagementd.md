---
name: "remotemanagementd"
summary: "Gets configuration information from an organization's device management server over HTTP, processes it, and sends status messages back."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/remotemanagementd"
kind: daemon
launchd_labels: ["com.apple.remotemanagementd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# remotemanagementd

Gets configuration information from an organization's device management server over HTTP, processes it, and sends status messages back.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_rmd |
| Starts | On demand |
| Connected with | Declarative device management, Device management (MDM) enrollment, Managed configurations from work or school |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about remotemanagementd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remotemanagementd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remotemanagementd%3A%20&process=remotemanagementd) |

## What it does

This system daemon runs as the \_rmd user and handles declarative device management, where the server describes a target state and the Mac applies it. The server enables the device channel and user channel separately, and the man page does not mention screen sharing.

**History.** It was already present in macOS Mojave, whose man page, dated October 12, 2017, calls it the "MDM Version 2 protocol daemon". The current one, dated May 7, 2020, says "Remote Management protocol daemon".

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagementd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/remotemanagementd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.29 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- The Mac would probably stop fetching new or changed declarations. (inferred)
- Status reports would probably stop, leaving the management server with old information about the Mac. (inferred)

## Why it gets busy

- The management server sends a push, even a blank one, so the daemon syncs and checks for a status report to send. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))
- A subscribed status item changes, which causes a status report. A full report also goes out every 24 hours. ([documented](https://support.apple.com/guide/deployment/depb1bab77f8))

**Normal or not?** On a managed Mac, log entries such as "Syncing only if needed" and "There was no status report to send" (no status item needed an update) are routine.

## What you can do

- Look for sync, status and server response entries in its recent log: /usr/bin/log show --predicate 'subsystem=="com.apple.remotemanagementd"' --info --last 10m **Risk:** None to the system, but the output can contain details of the organization's management setup. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))
- To trigger a status report, have the administrator send a blank push from the management server, then check the log for a new sync. **Risk:** The page names none, but the Mac may also fetch pending management changes. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

## What it can reach

- **Entitlements:** 33, among them protected system storage (1), credentials and keys (4), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.remotemanagementd.http.apns-dev`, `com.apple.aps.remotemanagementd.http.apns-prod`, `com.apple.remotemanagementd`, `com.apple.remotemanagementd.store`.
- **Network:** It reaches the organization's management server over HTTP. Its launchd job also registers Apple Push Notification service names, probably so that a push can start a sync.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.ManagedClient.cloudconfigurationd-access`, `com.apple.appattest.spi`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.duet.activityscheduler.allow`, `com.apple.managedconfiguration.teslad-access`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.eda`, `com.apple.mobileactivationd.spi`, `com.apple.private.AuthorizationServices`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.managedclient.remotemanagement`, `com.apple.private.personas.propagate`, `com.apple.private.remotemanagement.configuration-subscriber-service`, `com.apple.private.rsr-cryptex-access`, `com.apple.private.security.protected-system-container`, `com.apple.security.attestation.access`, `com.apple.usermanagerd.persona.background`, `com.apple.usermanagerd.persona.create`, `com.apple.usermanagerd.persona.delete`, `com.apple.usermanagerd.persona.fetch`, `modify-anchor-certificates`

</details>

## launchd jobs

- `com.apple.remotemanagementd` (daemon): `/System/Library/LaunchDaemons/com.apple.remotemanagementd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Shows log output for a blank push, a sync and a status report, with the filters to find them.
2. [remotemanagementd(1) mojave man page](https://www.unix.com/man-page/mojave/1/remotemanagementd/) (unix.com, 2017-10-12): The older man page, which describes an MDM Version 2 client.

## Not known yet

- A supported way to turn it off
- Its files on disk

## Discuss remotemanagementd

Seen it use too much CPU, or know what is missing here? [Open an issue about remotemanagementd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remotemanagementd%3A%20&process=remotemanagementd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remotemanagementd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/remotemanagementd.md)
