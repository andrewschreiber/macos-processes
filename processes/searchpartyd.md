---
name: "searchpartyd"
summary: "Manages the encryption keys and reports that let nearby Apple devices locate lost devices through Apple's Find My network."
summary_basis: reported
path: "/usr/libexec/searchpartyd"
kind: daemon
launchd_labels: ["com.apple.icloud.searchpartyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# searchpartyd

Manages the encryption keys and reports that let nearby Apple devices locate lost devices through Apple's Find My network.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/searchpartyd)

## Why is searchpartyd using so much CPU?

- Some users report about a full CPU core of use for a long time, for example on macOS Sequoia 15.5. We found no cause published by Apple. ([discussions.apple.com](https://web.archive.org/web/20261120162949/https://discussions.apple.com/thread/256083341), reported, not rechecked)
- One developer saw high CPU time with repeated sandbox denials for the contacts service on a Mac where Find My had never been opened. ([developer.apple.com](https://developer.apple.com/forums/thread/740491), reported, not rechecked)
- On one firewall vendor's test Mac, a publish task ran about every 15 minutes; one run sent 230 bytes, another nothing. ([netmute.com](https://www.netmute.com/blog/what-is-searchpartyd-mac), reported)

**Normal or not?** One firewall vendor says short bursts after a macOS update are expected, but high CPU for days is not normal. Apple gives no guidance.

## What you can do

- If Find My has never been opened on this Mac, open it once and answer its Location Services request. One forum user linked the high CPU time to this. **Risk:** If allowed, Find My can use this Mac's location. Rests on one user's report. ([developer.apple.com](https://developer.apple.com/forums/thread/740491), reported, not rechecked)
- Turn off Find My Mac in the iCloud settings, which one blog says can reduce CPU use. **Risk:** Needs your Apple Account password. Not mentioned by the blog: you can no longer locate the Mac with Find My, and Activation Lock is turned off. ([applehelpwriter.com](https://applehelpwriter.com/2019/09/14/fix-searchpartyd-mac-high-cpu-problem), reported)

## Is searchpartyd a virus?

The genuine searchpartyd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.icloud.searchpartyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/searchpartyd`.

## Can I disable searchpartyd?

- Probably finding this Mac through the Find My network while offline. (inferred)
- Probably pairing and locating AirTag and other Find My accessories here. (inferred)
- Probably reporting other people's lost devices. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All \> Find My Mac. The Find My network has its own on/off option there. Turning off Find My Mac also removes Activation Lock.

**`launchctl disable`** (`com.apple.icloud.searchpartyd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does searchpartyd do?

Researchers at TU Darmstadt describe it as the main daemon for offline finding, running as root and building location reports for lost devices this Mac detects over Bluetooth. Its launchd job also offers beacon management, accessory discovery and pairing, and Apple's man page says users should not run it manually.

**Starts.** On demand.

**Connected with.** Find My app, Find My Mac, Find My network (offline finding), AirTag and other Find My accessories.

**History.** An OpenHaystack developer says offline finding needs macOS Catalina or later. macOS 10.15.7 moved cached location keys to a protected folder. Users report that macOS 15 moved the BeaconStore key to the iCloud keychain.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.7 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.36 s in the first hour after startup |
| Wakeups, idle desktop | 25 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 5 to 5.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 75, among them private user data (1), protected system storage (1), credentials and keys (4), kernel and hardware (1), Network and iCloud (24). They show what it may do, not what it does.
- **Mach services:** 23, for example `com.apple.icloud.searchpartyd.accessorydiscoverymanager`, `com.apple.icloud.searchpartyd.advertisementcache`, `com.apple.icloud.searchpartyd.aps`.
- **Network:** Research from 2021 found that offline finding exchanges encrypted location reports over HTTPS with gateway.icloud.com, through a separate helper on macOS. The entitlements also cover Apple push notifications, CloudKit and Apple's IDS messaging service.

<details><summary>All 75 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.SearchParty`

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.system-keychain`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-services`
- `com.apple.icloud.findmydeviced.access`
- `com.apple.icloud.fmfd.access`
- `com.apple.icloud.fsd.access`
- `com.apple.icloud.searchpartyd.access`
- `com.apple.icloud.searchpartyd.advertisementcache.access`
- `com.apple.icloud.searchpartyd.advertisementcache.read`
- `com.apple.icloud.searchpartyd.advertisementcache.write`
- `com.apple.icloud.searchpartyd.scheduler.access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.registration`
- `com.apple.private.ids.remotecredentials`
- `com.apple.private.ids.session`
- `com.apple.private.ids.session-private`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.system`
- `com.apple.bluetoothd.can-use-adv-buffers`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.findmy.locationquality.access`
- `com.apple.geoanalyticsd.telemetry`
- `com.apple.geoservices.setanydefault`
- `com.apple.locationd.Proximity.TagManagement`
- `com.apple.locationd.activity`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.status`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.ckks`
- `com.apple.private.communicationsfilter`
- `com.apple.private.corespotlight.bundleid`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.familycircle`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.private.storagekitd.info`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.system-container`
- `com.apple.security.system-groups`
- `com.apple.sharing.DurianTapPromptClient`
- `com.apple.spaceattribution.private`
- `com.apple.timed`
- `platform-application`

</details>

## Files

- `~/Library/com.apple.icloud.searchpartyd/`: Holds encrypted beacon records. A 2021 report names a MasterBeacons subfolder. ([source](https://github.com/seemoo-lab/openhaystack/issues/37))
- `~/Library/com.apple.icloud.searchpartyd/OwnedBeacons/`: Encrypted .record files for Find My accessories such as AirTags, per a public script. ([source](https://gist.github.com/YeapGuy/f473de53c2a4e8978bc63217359ca1e4))

## Management profile keys

- `allowFindMyDevice`: In the Restrictions payload (com.apple.applicationaccess), false disables Find My Device in the Find My app on macOS 10.15 and later. Apple does not say that it stops this daemon. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowFindMyFriends`: In the same payload, false disables Find My Friends in the Find My app on macOS 10.15 and later. Apple does not say that it stops this daemon. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.icloud.searchpartyd` (daemon): `/System/Library/LaunchDaemons/com.apple.icloud.searchpartyd.plist`

## Security history

- [CVE-2020-9986](https://support.apple.com/en-om/103037), fixed in macOS Catalina 10.15.7: A malicious application may be able to read sensitive location information. Apple names the component Find My, not this process.

## Discussion elsewhere

1. [Add Find My searchpartyd beacon artifacts, Pull Request \#2908](https://github.com/abrignoni/iLEAPP/pull/2908) (GitHub, 2026-11-26): Lists this daemon's record types for forensic examiners, tested on iOS images, not macOS.
2. [High CPU time for searchpartyd w/ associated sandbox restriction errors for contactsd.persistence](https://developer.apple.com/forums/thread/740491) (Apple Developer Forums, 2023-10): Links high CPU time to sandbox denials where Find My had never been opened.
3. [Private keys of regular devices, Issue \#37](https://github.com/seemoo-lab/openhaystack/issues/37) (GitHub, 2021-04-06): Discusses where the encrypted beacon records and their key are kept, including a reported macOS 15 change.
4. [Security and privacy analysis of Apple's offline finding system (TU Darmstadt)](https://ar5iv.labs.arxiv.org/html/2103.02282) (arXiv (ar5iv), 2021): Explains the protocol, keys, servers, daemons and the flaw fixed in macOS 10.15.7.
5. [searchpartyd on Mac: What It Is and Why It Goes Online](https://www.netmute.com/blog/what-is-searchpartyd-mac) (NetMute, 2026-12-06): Measures its traffic on a test Mac. The author sells a firewall app.

## What is missing

Do you know more, or did you see it misbehave? [Open an issue about searchpartyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=searchpartyd%3A%20&process=searchpartyd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22searchpartyd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
