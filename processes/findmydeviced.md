---
name: "findmydeviced"
summary: "The daemon for Find My Mac, the iCloud feature that locates, locks or erases a missing Mac."
summary_basis: documented
path: "/usr/libexec/findmydeviced"
kind: daemon
launchd_labels: ["com.apple.icloud.findmydeviced"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# findmydeviced

The daemon for Find My Mac, the iCloud feature that locates, locks or erases a missing Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Find My Mac, Find My app, Activation Lock, Find My network |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about findmydeviced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmydeviced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmydeviced%3A%20&process=findmydeviced) |

## What it does

launchd runs it as root for the whole system, not once per user. Its launchd job registers names for Apple push notifications, so requests from iCloud probably reach it that way. Its entitlements also cover location services, device activation, remote erase and searchpartyd, another Find My daemon. Apple's man page says it has no configuration options and that users should not run it manually.

**History.** The man page is dated January 11, 2014, and a published list of OS X 10.10 Yosemite launchd jobs includes it at the same path.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.icloud.findmydeviced"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/findmydeviced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.7 to 2.9 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.icloud.findmydeviced`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably the Mac can no longer respond to locate, lock or erase requests from Find My. (inferred)

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> See All \> Find My Mac \> Turn Off. This also turns off Activation Lock.

## What you can do

- If the Find My icon has a warning badge during setup, turn on System Settings \> Privacy & Security \> Location Services, then Find My in the list, or Find My Mac under System Services \> Details. **Risk:** Apple's page names none, but other apps you allowed before may also use your location again. ([documented](https://support.apple.com/guide/findmy-mac/set-up-fmm53101237/mac))
- If the Mac has several user accounts, check whether another one uses Find My Mac, as only one user at a time can. **Risk:** Turning it off for the other user probably turns off Activation Lock too. ([documented](https://support.apple.com/guide/findmy-mac/set-up-fmm53101237/mac))
- If you do not want the feature, turn off Find My Mac in System Settings instead of stopping the daemon. You may need the Apple Account password. **Risk:** Also turns off Activation Lock, leaving a lost or stolen Mac less protected. ([documented](https://support.apple.com/en-us/102541))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 53, among them private user data (1), kernel and hardware (4), Network and iCloud (16). They show what it may do, not what it does.
- **Mach services:** `com.apple.icloud.findmydeviced`, `com.apple.icloud.findmydeviced.aps-demo`, `com.apple.icloud.findmydeviced.aps-development`, `com.apple.icloud.findmydeviced.aps-production`, `com.apple.icloud.findmydeviced.ua-services`.
- **Network:** Probably Apple's push notification service and iCloud. Its launchd job registers push service names, and its entitlements include push connections and CloudKit. No Apple page that we found lists its servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.private.iokit.assertonbattery`, `com.apple.private.iokit.assertonlidclose`, `com.apple.private.iokit.interactive-push`, `com.apple.private.security.nvram.fmm`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.icloud.FindMyDevice.FindMyDeviceEraseXPCService.access`, `com.apple.icloud.FindMyDevice.FindMyDeviceIdentityXPCService.access`, `com.apple.icloud.FindMyDevice.FindMyDeviceSharedConfigurationXPCService.access`, `com.apple.icloud.searchpartyd.beaconmanager`, `com.apple.icloud.searchpartyd.ownersession`, `com.apple.icloud.searchpartyd.pairingmanager`, `com.apple.icloud.searchpartyd.securelocations`, `com.apple.icloud.searchpartyd.securelocations.access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.icloud.FindMyDeviceBridge.access`

**Other:** `adi-client`, `application-identifier`, `com.apple.authkit.client.private`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`, `com.apple.findmy.findmylocate.settings`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.mobileactivationd.spi`, `com.apple.nfcd.hwmanager`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.admin.writeconfig`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.bmk.allow`, `com.apple.private.ckks`, `com.apple.private.critical-wake-push`, `com.apple.private.dark-wake-push`, `com.apple.private.darwin-notification.restrict-post.fmip.lostmode.enable`, `com.apple.private.findmymacd.spi`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.octagon`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.storagekitd.info`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.system-groups`

</details>

## Management profile keys

- `allowFindMyDevice (com.apple.applicationaccess)`: If false, disables Find My Device in the Find My app. Available since macOS 10.15. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.icloud.findmydeviced` (daemon): `/System/Library/LaunchDaemons/com.apple.icloud.findmydeviced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss findmydeviced

Seen it use too much CPU, or know what is missing here? [Open an issue about findmydeviced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmydeviced%3A%20&process=findmydeviced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmydeviced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmydeviced.md)
