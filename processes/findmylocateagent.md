---
name: "findmylocateagent"
summary: "Probably handles location sharing with people in Find My; Apple's man page only calls it a Find My user agent."
summary_basis: inferred
path: "/usr/libexec/findmylocateagent"
kind: agent
launchd_labels: ["com.apple.findmy.findmylocateagent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# findmylocateagent

Probably handles location sharing with people in Find My; Apple's man page only calls it a Find My user agent.

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | Find My app, Share My Location, Find My location notifications |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about findmylocateagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmylocateagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmylocateagent%3A%20&process=findmylocateagent) |

## What it does

Its launchd job offers separate services named for friendship, location, fences and settings, and registers under Find My Friends (fmf) and Find My Device (fmd) names. It links CoreLocation and Contacts, and Apple does not document how it divides work with other Find My processes such as searchpartyd.

**History.** A May 2025 Der Flounder post lists its logging subsystem in macOS 15.4.1; no source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.findmy.findmylocateagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/findmylocateagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.5 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.21 s in the first hour after startup |
| Wakeups, idle desktop | 20 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably location sharing with friends and family, and location notifications about people. (inferred)

**Supported way to turn it off.** Find My app \> People \> Me \> turn off Share My Location. This stops sharing your location with everyone. Apple does not say that it stops this process.

## What you can do

- If Find My cannot be turned on or used, move com.apple.findmy.findmylocateagent.plist out of ~/Library/Preferences, then restart the Mac. iDownloadBlog says macOS recreates the file. **Risk:** Some Find My preferences may be lost, as Apple does not document the file's contents. Keep the moved copy. ([reported](https://www.idownloadblog.com/?p=1049309))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 45, among them private user data (1), Network and iCloud (17). They show what it may do, not what it does.
- **Mach services:** 9, for example `com.apple.findmy.findmylocate.fenceservice`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`.
- **Network:** Its entitlements and launchd job point to Apple push notifications, Apple's device messaging service (IDS) and iCloud through CloudKit, probably to exchange sharing requests and locations. No source found lists its hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-services`, `com.apple.icloud.findmydeviced.access`, `com.apple.icloud.searchpartyd.securelocations.access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.registration`, `com.apple.private.ids.remotecredentials`, `com.apple.private.ids.session`, `com.apple.private.ids.session-private`, `com.apple.private.network.socket-delegate`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.chrono.invalidate-timelines`, `com.apple.chronoservices`, `com.apple.developer.hardened-process`, `com.apple.private.accounts.allaccounts`, `com.apple.private.communicationsfilter`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.security.allow-migration`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.system-container`, `com.apple.security.ts.application-group-support`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.timed`, `platform-application`

</details>

## Files

- `~/Library/Preferences/com.apple.findmy.findmylocateagent.plist`: Preference file, reported to be recreated after a restart if removed. ([source](https://www.idownloadblog.com/?p=1049309))
- `/System/Library/Preferences/Logging/Subsystems/com.apple.findmy.findmylocateagent.plist`: Unified logging configuration for the subsystem com.apple.findmy.findmylocateagent, as listed for macOS 15.4.1. ([source](https://derflounder.wordpress.com/2025/05/05/accessing-subsystem-logging-configurations-used-by-the-macos-unified-logging-on-macos-sequoia/))

## Management profile keys

- `allowFindMyFriends (com.apple.applicationaccess)`: If false, disables Find My Friends in the Find My app (macOS 10.15 and later). Apple does not say whether the process still runs. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.findmy.findmylocateagent` (agent): `/System/Library/LaunchAgents/com.apple.findmy.findmylocateagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem

## Discuss findmylocateagent

Seen it use too much CPU, or know what is missing here? [Open an issue about findmylocateagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmylocateagent%3A%20&process=findmylocateagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmylocateagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmylocateagent.md)
