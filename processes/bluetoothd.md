---
name: "bluetoothd"
summary: "The macOS daemon that manages Bluetooth connections to keyboards, mice, headphones and nearby devices, and serves apps that use Bluetooth."
summary_basis: reported
path: "/usr/sbin/bluetoothd"
kind: daemon
launchd_labels: ["com.apple.bluetoothd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bluetoothd

The macOS daemon that manages Bluetooth connections to keyboards, mice, headphones and nearby devices, and serves apps that use Bluetooth.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/bluetoothd)

## Why is bluetoothd using so much CPU?

- A specific paired device. One macOS Monterey user saw CPU use fall from 216% to 0% right after removing two. ([discussions.apple.com](https://web.archive.org/web/20261116212319/https://discussions.apple.com/thread/253487034), reported, not rechecked)
- A forged MagicPairing message from a nearby attacker. In a 2020 paper, researchers put bluetoothd on macOS Catalina 10.15 into a long loop at 100% CPU, which also blocked other Bluetooth traffic. ([ar5iv.arxiv.org](https://ar5iv.arxiv.org/html/2005.07255), reported)

## What you can do

- If CPU use stays high, remove paired devices one at a time in System Settings \> Bluetooth, checking bluetoothd in Activity Monitor after each. **Risk:** Removed devices must be paired again. Keep a wired or built-in keyboard and pointer at hand. ([discussions.apple.com](https://web.archive.org/web/20261116212319/https://discussions.apple.com/thread/253487034), reported, not rechecked)
- If a Bluetooth mouse lags or drops while an HDMI display or USB drive is connected, test without them. An Apple engineer suggested radio interference as a possible cause, but called it a guess. **Risk:** No display or drive during the test. Eject the drive first. ([developer.apple.com](https://developer.apple.com/forums/thread/848173), reported)

## Is bluetoothd a virus?

The genuine bluetoothd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.bluetoothd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/bluetoothd`.

## Can I disable bluetoothd?

- Handoff, Continuity and Instant Hotspot may not work between devices, as Apple says of Bluetooth being off. ([support.apple.com](https://support.apple.com/guide/mac-help/turn-bluetooth-on-or-off-blth1008/mac), documented)
- Bluetooth keyboards, mice, trackpads and headphones would probably disconnect. (inferred)
- Apps that use CoreBluetooth would probably be unable to scan or connect. ([ar5iv.arxiv.org](https://ar5iv.arxiv.org/html/2005.07255), inferred)

**Supported way to turn it off.** Turn Bluetooth off in System Settings \> Bluetooth; this is not documented to stop the process. A desktop Mac may refuse if its only mouse, keyboard or trackpad uses Bluetooth.

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does bluetoothd do?

launchd starts it as root at load and keeps it alive; CoreBluetooth apps reach it over XPC, so their scans or connections can appear in the log under bluetoothd. A 2020 paper on older macOS versions calls its role more administrative, because much of the stack then sat in the IOBluetooth framework.

**Starts.** At startup, restarted under conditions.

**Connected with.** Bluetooth settings and the Control Center Bluetooth menu, Bluetooth keyboards, mice and trackpads, AirPods and other Bluetooth audio, Handoff, Continuity and Instant Hotspot, Apps that scan for or connect to Bluetooth devices.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.6 MB |
| CPU time, idle desktop | 0.32 s in 30 minutes, 0.98 s in the first hour after startup |
| Wakeups, idle desktop | 461 in 30 minutes |
| Memory, login screen | 5.1 to 5.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothPeripheral`, `kTCCServiceWillow`.
- **Entitlements:** 156, among them private user data (7), protected system storage (3), credentials and keys (6), kernel and hardware (10), Network and iCloud (14). They show what it may do, not what it does.
- **Mach services:** 15, for example `com.apple.BTAudioHALPlugin.xpc`, `com.apple.ExposureNotification`, `com.apple.ULLAConcierge.xpc.diagnostics`.

<details><summary>All 156 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.private.tcc.manager.service-override.modify`
- `com.apple.private.tcc.set_client_data`

**Protected system storage**

- `com.apple.private.security.storage.Bluetooth`
- `com.apple.private.security.storage.ExposureNotification`
- `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys**

- `com.apple.keystore.device`
- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.keychain.sysbound`
- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.aop.hid-device.user-client`
- `com.apple.bluetooth.iokit-user-access`
- `com.apple.developer.driverkit.userclient-access`
- `com.apple.hid.manager.user-access-device`
- `com.apple.private.driverkit.driver-access`
- `com.apple.private.iokit.nvram-bluetooth`
- `com.apple.private.iokit.powersource-control`
- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.iokit-user-client-class`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.icloud.findmydeviced.access`
- `com.apple.icloud.searchpartyd.access`
- `com.apple.icloud.searchpartyd.advertisementcache.access`
- `com.apple.icloud.searchpartyd.advertisementcache.write`
- `com.apple.icloud.searchpartyd.beaconmanager`
- `com.apple.icloud.searchpartyd.finderstatemanager.access`
- `com.apple.icloud.searchpartyd.ownersession`
- `com.apple.networking.ethernet.user-access`
- `com.apple.networkrelay.devices.read`
- `com.apple.networkrelay.xpcComm`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.networkserviceproxy`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `aop2.bluetooth-data.ent`
- `application-identifier`
- `com.apple.BTServer.avrcp`
- `com.apple.BTServer.le`
- `com.apple.BTServer.le.agent`
- `com.apple.BTServer.map`
- `com.apple.BTServer.pbap`
- `com.apple.BTServer.rawBytesAdvertise`
- `com.apple.BluetoothServices`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CompanionLink`
- `com.apple.Contacts.database-allow`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.DeviceAccess`
- `com.apple.DeviceAccess.private`
- `com.apple.MobileInternetSharing.allow`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.afk.shmem-user`
- `com.apple.afk.user`
- `com.apple.aop.durant.user-client`
- `com.apple.aop.fastpath.user-client`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.bluetooth.airpodslogging`
- `com.apple.bluetooth.control`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.latencyCritical`
- `com.apple.bluetooth.user.services`
- `com.apple.bluetoothaudiod`
- `com.apple.bulletinboard.observer`
- `com.apple.bulletinboard.utilities`
- `com.apple.centaurid.xpc`
- `com.apple.corecapture.manager-access`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coretelephony.Identity.get`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.homekit`
- `com.apple.driver.AppleBluetoothModule.user-access`
- `com.apple.driver.AppleConvergedIPC.user-access`
- `com.apple.driver.AppleConvergedIPCControl.user-access`
- `com.apple.driver.BTDebug.user-access`
- `com.apple.driver.BTInterposerKEXT.user-access`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.homekit.private-spi-access`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.synchronous`
- `com.apple.mobileactivationd.spi`
- `com.apple.multitasking.unlimitedassertions`
- `com.apple.nearbyinteraction.background`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.lpemConfig`
- `com.apple.powerui.smartcharging.AudioAccessory`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `com.apple.private.accessories.transport-client`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appletamanager.allow`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-write`
- `com.apple.private.carkit`
- `com.apple.private.carkit.carconnectiontime`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.darwin-notification.restrict-post.audioaccessoryd.MuteState`
- `com.apple.private.dprivacyd.allow`
- `com.apple.private.dprivacyd.metadata.allow`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.homekit`
- `com.apple.private.homekit.beacon-keybag`
- `com.apple.private.mobilerepair.xpc`
- `com.apple.private.nearbyinteraction.privileged`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.power.notifications`
- `com.apple.private.sessionkit.listener`
- `com.apple.private.skywalk.register-user-pipe`
- `com.apple.private.timetool`
- `com.apple.private.trac.bridge.allow`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.rapport.Client`
- `com.apple.runningboard.process-state`
- `com.apple.searchparty.managedperipheral`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.script-restrictions`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.ts.springboard-services`
- `com.apple.security.ts.tmpdir`
- `com.apple.sharing.Client`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.allowallcallurls`
- `com.apple.springboard.launchapplications`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.springboard.remote-alert`
- `com.apple.springboard.smartCoverObserving`
- `com.apple.springboard.statusbarstyleoverrides`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.timed`
- `com.apple.wifi.events`
- `com.apple.wifi.events.private`
- `com.apple.wifi.manager-access`
- `com.apple.wlan.authentication`
- `platform-application`
- `seatbelt-profiles`

</details>

## Files

- `/Library/Preferences/com.apple.Bluetooth.plist`: Paired devices, addresses, names and last connection times, per forensic documentation. Not confirmed for macOS 27. ([source](https://docs-macfor-io.pages.dev/plugins/devices-bluetooth/))
- `~/Library/Preferences/ByHost/com.apple.Bluetooth.*.plist`: Per-user Bluetooth preferences, keyed by hardware UUID. Not confirmed for macOS 27. ([source](https://docs-macfor-io.pages.dev/plugins/devices-bluetooth/))

## Management profile keys

- `allowBluetoothModification (com.apple.applicationaccess)`: If false, prevents changes to Bluetooth settings, but does not stop the process. macOS 13.0 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowBluetoothSharingModification (com.apple.applicationaccess)`: If false, prevents changes to the Bluetooth sharing setting. macOS 14.0 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.bluetoothd` (daemon): `/System/Library/LaunchDaemons/com.apple.bluetoothd.plist`

## Security history

- [CVE-2026-113970](https://support.apple.com/en-us/149718), fixed in macOS Golden Gate 27.2.1: An attacker in Bluetooth range may be able to corrupt process memory. Apple names the component, not bluetoothd. Apple names the component Bluetooth, not this process.
- [CVE-2026-132464](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to gain root privileges. Apple names the component, not bluetoothd. Apple names the component Bluetooth, not this process.
- [CVE-2026-113884](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An attacker in physical proximity may be able to read unauthorized files. Apple names the component, not bluetoothd. Apple names the component Bluetooth, not this process.
- [CVE-2026-132448](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may gain unauthorized access to Bluetooth. Apple names the component, not bluetoothd. Apple names the component Bluetooth, not this process.

## Discussion elsewhere

1. [macOS 26.7: opening Control Center Sound causes BLE HID mouse lag, HID service loss, and result 307](https://developer.apple.com/forums/thread/848173) (Apple Developer Forums, 2026-09): bluetoothd log lines for a failing mouse, with an Apple engineer's reply.
2. [MagicPairing: Apple's Take on Securing Bluetooth Peripherals](https://ar5iv.arxiv.org/html/2005.07255) (arXiv, 2020): Research paper on the daemon's AirPods pairing and the flaws found in it.
3. [bluetoothd high cpu usage](https://web.archive.org/web/20261116212319/https://discussions.apple.com/thread/253487034) (Apple Community, archived copy): Long Monterey-era thread on high CPU use; one user fixed it by removing paired devices.
4. [DEMO: Attaching InternalBlue to the Proprietary macOS IOBluetooth Framework](https://ar5iv.arxiv.org/html/2005.14606) (arXiv, 2020): How CoreBluetooth, bluetoothd and IOBluetooth fit together on Mojave and Catalina.

## What is missing

How to tell normal work from a problem, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about bluetoothd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bluetoothd%3A%20&process=bluetoothd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bluetoothd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
