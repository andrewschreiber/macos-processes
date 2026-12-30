---
name: "AMPDevicesAgent"
summary: "Syncs iPhones, iPads and iPods with the Mac and backs them up through Finder."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AMPDevices.framework/Versions/A/Support/AMPDevicesAgent"
kind: agent
launchd_labels: ["com.apple.AMPDevicesAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AMPDevicesAgent

Syncs iPhones, iPads and iPods with the Mac and backs them up through Finder.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Finder: iPhone, iPad and iPod in the sidebar, Syncing over USB or Wi-Fi, Local iPhone and iPad backups on the Mac, Keychain prompt for "iOS Backup" |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AMPDevicesAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPDevicesAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPDevicesAgent%3A%20&process=AMPDevicesAgent) |

## What it does

It runs as a launchd agent for the logged-in user, not as root; Apple's man page lists no configuration options and says users should not run it manually. A 2019 article says it works alongside AMPDeviceDiscoveryAgent, which finds devices over Wi-Fi.

**History.** Reported as new in macOS Catalina (10.15), when syncing moved from iTunes to Finder.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AMPDevicesAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AMPDevices.framework/Versions/A/Support/AMPDevicesAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Syncing of iPhones, iPads and iPods. (inferred)
- Local iPhone and iPad backups through Finder. ([inferred](https://georgegarside.com/blog/macos/stop-finder-opening-when-connecting-iphone/))

**Supported way to turn it off.** Wi-Fi syncing only: Finder \> select the device \> General \> "Show this \[device\] when on Wi-Fi". We found no supported switch for the whole process.

## Why it gets busy

- A device sync or local backup is running, possibly in the background over Wi-Fi. ([reported](https://georgegarside.com/blog/macos/stop-finder-opening-when-connecting-iphone/))
- A device set up for Wi-Fi syncing is plugged into power, which Apple says starts an automatic sync. ([documented](https://support.apple.com/102471))

**Normal or not?** One 2019 article says high CPU use is normal during a sync or backup and drops afterward. High use at other times does not fit that pattern.

## What you can do

- If background Wi-Fi syncs keep it busy, connect the device and select it in the Finder sidebar. Clearing "Show this \[device\] when on Wi-Fi" under General and clicking Apply should stop them. **Risk:** The device will probably no longer sync over Wi-Fi, so you may need a cable. ([inferred](https://support.apple.com/guide/mac-help/mchlada1d602))
- If the "iOS Backup" keychain prompt keeps returning, check in Activity Monitor that the process is Apple's. Then enter your login password and choose Always Allow. **Risk:** The process keeps access to that keychain item. Do not approve a prompt from a process at another path. ([reported](https://macreports.com/ampdevicesagent-what-is-it/))
- To stop automatic syncing on connection, run: defaults write com.apple.AMPDevicesAgent dontAutomaticallySyncIPods -bool true. Then log out and back in. **Risk:** You must start syncs yourself. Reported for Catalina, not confirmed for current macOS. The published undo command, defaults delete com.apple.AMPDevicesAgent, removes all of the agent's preferences. ([reported](https://georgegarside.com/blog/macos/stop-finder-opening-when-connecting-iphone/))
- If the iPhone appears in Finder for a few seconds and then vanishes, quit AMPDevicesAgent in Activity Monitor and plug the iPhone in again. **Risk:** Interrupts any running sync or backup. Reported by one user on a Catalina beta. ([reported](https://github.com/ryanzzff/til/blob/master/mac/catalina-failed-to-sync-iphone-with-finder.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`, photos.
- **Entitlements:** 22, among them private user data (2), protected system storage (1), credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.amp.devicesd`, `com.apple.amp.library.devicecontents`.
- **Network:** Syncs with iPhones and iPads on the same Wi-Fi network when Wi-Fi syncing is on. We found no source that lists the internet servers it contacts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.photos.service.internal.cloud`, `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.mobilesync.heritable`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.iokit.IOPort.TRM.user-access`, `com.apple.iokit.IOPort.user-access`

**Other:** `adi-client`, `com.apple.amp.artwork.client`, `com.apple.amp.devices.client`, `com.apple.amp.library.client`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.private.DeviceSupportUpdater.requestor`, `com.apple.private.accounts.allaccounts`, `com.apple.private.allow-weak-reply-port`, `com.apple.private.bookkit`, `com.apple.private.fpsd.client`, `com.apple.private.notificationcenter-system`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.security.files.user-selected.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Files

- `~/Library/Application Support/MobileSync/Backup/`: Local iPhone and iPad backups. Use Manage Backups in Finder; Apple warns that a deleted backup cannot be recovered. ([source](https://support.apple.com/108809))

## launchd jobs

- `com.apple.AMPDevicesAgent` (agent): `/System/Library/LaunchAgents/com.apple.AMPDevicesAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Catalina failed to sync iPhone with Finder](https://github.com/ryanzzff/til/blob/master/mac/catalina-failed-to-sync-iphone-with-finder.md) (github.com): Has log lines from a failed connection to compare with your own.
2. [AMPDevicesAgent explained](https://georgegarside.com/blog/macos/stop-finder-opening-when-connecting-iphone/) (georgegarside.com, 2019-12-13): Covers the keychain access list, sync settings and high CPU use on Catalina, with reader comments.
3. [AMPDevicesAgent? What Is It?](https://macreports.com/ampdevicesagent-what-is-it/) (macreports.com, 2019-11-28): Shows the keychain prompt's wording, says the process is Apple's, and suggests Always Allow on a trusted Mac.

## Not known yet

- Result of removing it

## Discuss AMPDevicesAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AMPDevicesAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPDevicesAgent%3A%20&process=AMPDevicesAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPDevicesAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ampdevicesagent.md)
