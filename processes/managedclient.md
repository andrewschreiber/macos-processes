---
name: "ManagedClient"
summary: "Applies managed preferences and configuration profiles, the settings that an organization or an installed profile puts in place."
summary_basis: documented
path: "/System/Library/CoreServices/ManagedClient.app/Contents/MacOS/ManagedClient"
kind: daemon
launchd_labels: ["com.apple.ManagedClient.enroll","com.apple.ManagedClient.mechanism","com.apple.ManagedClient","com.apple.ManagedClient.startup"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ManagedClient

Applies managed preferences and configuration profiles, the settings that an organization or an installed profile puts in place.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand, at startup |
| Connected with | Configuration profiles, Device management (MDM), Managed preferences (MCX), Automated Device Enrollment |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ManagedClient](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedClient%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedClient%3A%20&process=ManagedClient) |

## What it does

Apple's man page says not to run it by hand. It has four launchd jobs, all running as root: main, startup (starts at load), enroll and mechanism.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ManagedClient"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ManagedClient.app/Contents/MacOS/ManagedClient`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 15 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Managed preferences and configuration profiles would probably stop working. (inferred)
- Automated device enrollment would probably fail when fetching the activation profile. ([inferred](https://www.readkong.com/page/a-deep-dive-into-macos-mdm-jesse-endahl-fleetsmith-max-5606736))

## Why it gets busy

- Memory leak set off by VMware Workspace ONE Intelligent Hub 22.03 on managed Macs, growing by hundreds of MB per hour, up to about 20 GB. ([reported](https://web.archive.org/web/20261118113459/https://discussions.apple.com/thread/253960358), not rechecked)
- Very high memory use that ended after quitting Dropbox, though the original poster doubted that Dropbox was the cause. ([reported](https://www.dropboxforum.com/discussions/101001016/managedclient-process-consumes-so-much-memory-it-causes-a-kernel-panic/302369), not rechecked)
- High CPU after a restart, or when closing a laptop sharing its internet connection over Wi-Fi (old forum report, no confirmed cause). ([reported](https://forums.macrumors.com/threads/managedclient-process-uses-up-cpu.1663457), not rechecked)

## What you can do

- Update Workspace ONE Intelligent Hub 22.03 to 22.05 or later, which users said ended the memory growth. **Risk:** On a work Mac, the IT team should do the update. Quitting ManagedClient helped only briefly, because it came back and grew again. ([reported](https://web.archive.org/web/20261118113459/https://discussions.apple.com/thread/253960358), not rechecked)
- To diagnose profile problems, turn on debug logging: sudo log config --subsystem com.apple.ManagedClient --mode="level:debug,persist:debug" **Risk:** Debug logs stay on disk until reset: sudo log config --subsystem com.apple.ManagedClient --reset ([reported](https://mosen.github.io/profiledocs/troubleshooting/logging.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, photos, reminders, all files (Full Disk Access), `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 40, among them private user data (1), protected system storage (5), security controls (1), credentials and keys (7), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.ManagedClient.enroll`, `com.apple.ManagedClient.mechanism`, `com.apple.ManagedClient.agent`, `com.apple.ManagedClient.startup`.
- **Network:** During automated enrollment, it contacts the MDM server URL in the enrollment profile, according to a 2018 Black Hat talk. Its entitlements suggest that it also uses Apple Push Notification service.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.ConfigurationProfilesPrivate`, `com.apple.private.security.storage.ManagedConfigurationFiles`, `com.apple.private.security.storage.Safari`, `com.apple.private.security.storage.universalaccess`, `com.apple.rootless.storage.ConfigurationProfilesPrivate`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.config.set`, `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.applecredentialmanager.contextdataextendedmaxage.allow`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.ManagedClient.cloudconfigurationd-access`, `com.apple.bluetooth.system`, `com.apple.locationd.authorizeapplications`, `com.apple.managedconfiguration.teslad-access`, `com.apple.mobileactivationd.spi`, `com.apple.private.accounts.allaccounts`, `com.apple.private.admin.writeconfig`, `com.apple.private.biometrickit.allow-config`, `com.apple.private.biometrickit.allow-connect`, `com.apple.private.configurationprofiles.bootstraptoken.readwrite`, `com.apple.private.diskarbitration.disk_set_adoption`, `com.apple.private.logind.spi`, `com.apple.private.managedclient.mdmclient-private`, `com.apple.private.opendirectoryd.BootstrapToken`, `com.apple.private.opendirectoryd.auth-hint`, `com.apple.private.opendirectoryd.modify_uuid`, `com.apple.private.opendirectoryd.securetoken`, `com.apple.security.device.bluetooth`, `com.apple.security.system-groups`, `com.apple.tzlink.allow`, `com.apple.wifi.associate`, `com.apple.wifi.scan`, `com.apple.wifi.set_power`, `com.apple.wlan.authentication`

</details>

## Files

- `/Library/Managed Preferences`: Holds property lists of managed settings, such as com.google.Chrome.plist. ([source](https://developer.apple.com/forums/thread/767845))
- `/Library/Logs/ManagedClient/ManagedClient.log`: Managed preferences (MCX) log from older documentation; may not exist on current macOS. ([source](https://mosen.github.io/profiledocs/troubleshooting/logging.html))

## Management profile keys

- `com.apple.ManagedClient.preferences`: Sets managed preferences for app preference domains, as forced or set-once values. It does not turn the process off. ([source](https://developer.apple.com/documentation/devicemanagement/managedpreferences.md))

## launchd jobs

- `com.apple.ManagedClient.enroll` (daemon): `/System/Library/LaunchDaemons/com.apple.ManagedClient.enroll.plist`
- `com.apple.ManagedClient.mechanism` (daemon): `/System/Library/LaunchDaemons/com.apple.ManagedClient.mechanism.plist`
- `com.apple.ManagedClient` (daemon): `/System/Library/LaunchDaemons/com.apple.ManagedClient.plist`
- `com.apple.ManagedClient.startup` (daemon): `/System/Library/LaunchDaemons/com.apple.ManagedClient.startup.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [managed settings pushed through dscl are not appearing in /Library/Managed Preferences/ empty on Sequoia](https://developer.apple.com/forums/thread/767845) (Apple Developer Forums, 2024-11): Three users report missing managed preferences on macOS 15, with log excerpts. No Apple reply or fix.
2. [Process "ManagedClient" RAM usage?](https://web.archive.org/web/20261118113459/https://discussions.apple.com/thread/253960358) (Apple Community, archived copy): Admins trace the memory growth to a Hub version and report which update ended it.
3. [A Deep Dive into macOS MDM](https://www.readkong.com/page/a-deep-dive-into-macos-mdm-jesse-endahl-fleetsmith-max-5606736) (readkong.com (Black Hat USA 2018 slides), 2018-08-09): Shows which enrollment steps belong to ManagedClient, cloudconfigurationd and mdmclient.
4. [Configuration Profiles documentation: Logging](https://mosen.github.io/profiledocs/troubleshooting/logging.html) (mosen.github.io): Lists debug logging commands and log filters for profile installation and certificate payloads.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss ManagedClient

Seen it use too much CPU, or know what is missing here? [Open an issue about ManagedClient](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedClient%3A%20&process=ManagedClient) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedClient%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedclient.md)
