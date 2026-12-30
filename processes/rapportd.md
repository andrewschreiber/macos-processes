---
name: "rapportd"
summary: "Lets nearby Apple devices find and talk to each other, enabling Phone Call Handoff and other communication features, per Apple's man page."
summary_basis: documented
path: "/usr/libexec/rapportd"
kind: daemon and agent
launchd_labels: ["com.apple.rapportd","com.apple.rapportd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# rapportd

Lets nearby Apple devices find and talk to each other, enabling Phone Call Handoff and other communication features, per Apple's man page.

macOS 13 to 27 · Macs and VMs · daemon and agent, runs as the logged-in user or root

[Web page with charts](https://usesour.com/docs/macos/rapportd)

## Why is rapportd using so much CPU?

- Steady high CPU use is usually a device discovery loop, says a firewall vendor's guide, which shows no logs for this. ([netmute.com](https://www.netmute.com/blog/what-is-rapportd-mac), reported)

**Normal or not?** It is reported to be close to idle most of the time. Expect a listening TCP port with a changing number on all interfaces, and connections to other Apple devices on the same network. Apple's copy is at /usr/libexec/rapportd; IBM Trusteer software has used the same name under /Library/Rapport/.

## What you can do

- If load or traffic stays high, turn off Allow Handoff in System Settings \> General \> AirDrop & Continuity. If nothing changes, turn it back on. **Risk:** Handoff stops. Apple says Sidecar, Universal Control and Universal Clipboard also need this setting. ([mole.fit](https://mole.fit/blog/what-is-rapportd-mac), reported)
- If the firewall asks and you use Handoff, Universal Clipboard, Universal Control or Sidecar, allow incoming connections for /usr/libexec/rapportd. **Risk:** Exposes its port to the local network. Install current macOS updates, because Apple fixed local network flaws in rapportd in late 2026. ([portisapp.com](https://portisapp.com/blog/apple-processes-listening-on-mac/), reported)

## Is rapportd a virus?

The genuine rapportd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.rapportd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/rapportd`.

## Can I disable rapportd?

- Phone Call Handoff and other communication features between Apple devices, per the man page. (documented)
- Handoff, Universal Clipboard, Instant Hotspot and Apple Watch unlocking reportedly fail when its incoming connections are denied. ([netmute.com](https://www.netmute.com/blog/what-is-rapportd-mac), reported)

**Supported way to turn it off.** System Settings \> General \> AirDrop & Continuity (AirDrop & Handoff on some versions) \> Allow Handoff between this Mac and your iCloud devices. This turns off Handoff, not the process.

**`launchctl disable`** (`com.apple.rapportd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

## What does rapportd do?

launchd defines a user agent, offering the CompanionLink, PairingManager and RemoteDisplay services, and a root daemon, offering a service for Auto Unlock. The pyatv project, which studied the protocol from outside Apple, says rapportd implements the Companion protocol and, in theory, relays messages between devices and local processes.

**Starts.** On demand.

**Connected with.** Handoff, Phone call handoff, Universal Clipboard, Universal Control, Sidecar.

**History.** A 2017 article says it arrived in macOS 10.12 and appeared to become active only in 10.13, when users began to see firewall prompts.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.6 MB |
| CPU time, idle desktop | 0.1 s in 30 minutes, 0.48 s in the first hour after startup |
| Wakeups, idle desktop | 326 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothPeripheral`, `kTCCServiceLiverpool`, `kTCCServiceWillow`.
- **Entitlements:** 139, among them private user data (2), protected system storage (1), credentials and keys (1), kernel and hardware (9), Network and iCloud (21). They show what it may do, not what it does.
- **Mach services:** 15, for example `com.apple.ApplicationService.ServiceDiscovery`, `com.apple.CompanionLink`, `com.apple.PairingManager`.
- **Network:** It listens on a changing TCP port on all interfaces; one test found 55322, another 49152. It advertises the Mac's Computer Name over Bonjour as \_companion-link.\_tcp. UDP 3722 is also reported at times, and its entitlements allow Apple push connections.

<details><summary>All 139 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.HomeKit`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.developer.driverkit.userclient-access`
- `com.apple.hid.manager.user-access-device`
- `com.apple.private.driverkit.driver-access`
- `com.apple.private.hid.client.event-dispatch`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.kernel.global-proc-info`
- `com.apple.private.skywalk.register-kernel-pipe`
- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.icloud.fmfd.access`
- `com.apple.networkd_privileged`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.agent.GroupRestricted`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.private.ids.session`
- `com.apple.private.network.interface-control`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `application-identifier`
- `com.apple.ApplicationService.ServiceDiscovery.client`
- `com.apple.CompanionLink`
- `com.apple.PairingManager.HomeKit`
- `com.apple.PairingManager.Read`
- `com.apple.PairingManager.Write`
- `com.apple.SiriVOXService.client`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.ahp`
- `com.apple.appletv.pbs.allow-screen-saver`
- `com.apple.appletv.pbs.allow-sleep`
- `com.apple.appletv.pbs.allow-wake`
- `com.apple.appletv.pbs.mediaremote`
- `com.apple.appletv.pbs.user-profiles`
- `com.apple.authkit.client.private`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.cdp.utility`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.homekit`
- `com.apple.developer.homekit.background-mode`
- `com.apple.extensionkit.host.extension-point-identifiers`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.frontboard.debugapplications`
- `com.apple.frontboard.launchapplications`
- `com.apple.homekit.private-spi-access`
- `com.apple.mediaremote.device-info`
- `com.apple.nearbyd.beacon`
- `com.apple.nearbyd.diagnostics`
- `com.apple.nearbyd.xpc`
- `com.apple.nearbyinteraction.background`
- `com.apple.nfcd.hce`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.fieldOperations`
- `com.apple.nfcd.session.reader.internal`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.apns-client`
- `com.apple.private.associated-domains`
- `com.apple.private.avfoundation.capture.desk-view-camera.allow`
- `com.apple.private.biome.read-only`
- `com.apple.private.ckks`
- `com.apple.private.continuitycapture.capabilities`
- `com.apple.private.coreservices.canmapbundleidtouuid`
- `com.apple.private.corewifi`
- `com.apple.private.familycircle`
- `com.apple.private.homehubd`
- `com.apple.private.homekit`
- `com.apple.private.homekit.home-location`
- `com.apple.private.homekit.pairing-identity`
- `com.apple.private.homekit.pairing-identity.private`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.neagent`
- `com.apple.private.nearbyinteraction.device-presence`
- `com.apple.private.nearbyinteraction.privileged`
- `com.apple.private.necp.policies`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.octagon`
- `com.apple.private.restrict-post.wifip2p.awdl.AWDLDiscoveryTimeout`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sharing.paired-contacts`
- `com.apple.private.sharing.unlock-manager`
- `com.apple.private.skywalk.observe-all`
- `com.apple.private.skywalk.observe-stats`
- `com.apple.private.skywalk.register-user-pipe`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.userprofiles.read`
- `com.apple.rapport.AccessPolicy`
- `com.apple.rapport.Client`
- `com.apple.rapport.NearbyInvitation`
- `com.apple.rapport.siri-audio`
- `com.apple.runningboard.assertions.rapportd`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.mach-task-name`
- `com.apple.sharing.Client`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.sharing.Services`
- `com.apple.sharing.Session`
- `com.apple.sharing.airdrop.service`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.symptom_diagnostics.report`
- `com.apple.system-task-ports.name.safe`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.usermanagerd.persona.observer`
- `com.apple.wifi.awdl`
- `com.apple.wifi.events`
- `com.apple.wifi.events.private`
- `com.apple.wifi.manager-access`
- `com.apple.wifi.wow`
- `com.apple.wifip2pd`
- `com.apple.wlan.authentication`
- `platform-application`
- `seatbelt-profiles`

</details>

## Management profile keys

- `allowActivityContinuation`: If false, disables activity continuation (Handoff). macOS 10.15 or later; deprecated on unsupervised devices and with Managed Apple Accounts. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/restrictions.json))
- `allowUniversalControl`: If false, disables Universal Control. macOS 13 or later. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/restrictions.json))

## launchd jobs

- `com.apple.rapportd` (agent): `/System/Library/LaunchAgents/com.apple.rapportd-user.plist`
- `com.apple.rapportd` (daemon): `/System/Library/LaunchDaemons/com.apple.rapportd.plist`

## Security history

- [CVE-2026-132447](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3 (also macOS Tahoe 26.7.4 and macOS Sequoia 15.8.4): An attacker on the local network may be able to cause unexpected system termination or corrupt process memory.
- [CVE-2026-113969](https://support.apple.com/en-us/149718), fixed in macOS Golden Gate 27.2.1: An attacker on the same network may be able to bypass the rate limit on AirPlay pairing code attempts.

## Discussion elsewhere

1. [What Is rapportd on Mac? 22 Devices Could See My Mac's Name](https://www.picklog.cc/blog/what-is-rapportd-mac) (picklog.cc, 2026-10-20): macOS 26.4.1 measurements: ports, Bonjour records, both launchd jobs, and why the -V option gets killed.
2. [What Is rapportd? The Apple Processes Listening on Your Mac](https://portisapp.com/blog/apple-processes-listening-on-mac/) (portisapp.com, 2026-11-12): Compares it with other Apple listeners on macOS 27.2, with commands to check them.
3. [What Is rapportd on Mac and Why Does It Want Network Access](https://mole.fit/blog/what-is-rapportd-mac) (mole.fit, 2026-11-09): Commands to list its ports, watch traffic and check its signature.
4. [what is rapportd?](https://applehelpwriter.com/2017/12/08/what-is-rapportd/) (applehelpwriter.com, 2017-12-08): Early history, and how to tell it from the IBM Trusteer process of the same name.
5. [Protocols](https://pyatv.dev/documentation/protocols/) (pyatv.dev): Outside research on the Companion protocol's discovery records, message types and sessions, with speculation marked.

## What is missing

Its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about rapportd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rapportd%3A%20&process=rapportd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rapportd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
