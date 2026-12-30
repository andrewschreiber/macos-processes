---
name: "CommCenter"
summary: "Part of Apple's CoreTelephony framework, it lets the Mac make and receive phone calls."
summary_basis: documented
path: "/System/Library/Frameworks/CoreTelephony.framework/Support/CommCenter"
kind: agent
launchd_labels: ["com.apple.CommCenter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CommCenter

Part of Apple's CoreTelephony framework, it lets the Mac make and receive phone calls.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/commcenter)

## Why is CommCenter using so much CPU?

- One user linked heavy activity and battery drain to Wi-Fi calling; it stopped after they turned off Calls from iPhone. The cause was not confirmed. ([forums.macrumors.com](https://forums.macrumors.com/threads/commcenter-and-wifi-calling.1942351), reported, not rechecked)

## What you can do

- In FaceTime \> Settings \> General, deselect Calls From iPhone. One user reported that this stopped heavy CommCenter activity. **Risk:** No calls through your iPhone on the Mac until you reselect it. ([forums.macrumors.com](https://forums.macrumors.com/threads/commcenter-and-wifi-calling.1942351), reported, not rechecked)

## Is CommCenter a virus?

The genuine CommCenter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CommCenter"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreTelephony.framework/Support/CommCenter`.

## Can I disable CommCenter?

- Phone calls on the Mac would probably stop working, because the man page names this as its function. (inferred)

**Supported way to turn it off.** FaceTime \> Settings \> General \> Calls From iPhone (deselect). This turns off iPhone calls on the Mac but is not documented to stop the process.

## What does CommCenter do?

It is a launchd agent for the logged-in user, kept alive even when no call is active, and offers Mach services through which other software reaches CoreTelephony. Its entitlements also cover CallKit and network settings, and Apple's man page says not to start it directly.

**Starts.** Restarted under conditions.

**Connected with.** Calls from iPhone, FaceTime app, Phone app, Wi-Fi calling on other devices.

**History.** Its man page is dated March 31, 2017, but a forum thread reports a crash on OS X El Capitan. Apple says iPhone calls need OS X Yosemite 10.10 or later.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.56 s in the first hour after startup |
| Wakeups, idle desktop | 28 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: microphone.
- **Entitlements:** 61, among them private user data (1), credentials and keys (1), kernel and hardware (2), Network and iCloud (21). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.aps.CommCenter`, `com.apple.commcenter.atcs.xpc`, `com.apple.commcenter.coretelephony.xpc`.
- **Network:** Its launchd job and entitlements show that it uses Apple's push notification service, IDS messaging and CloudKit. No source found lists the exact servers it contacts.

<details><summary>All 61 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.hid.manager.client`
- `com.apple.private.kernel.uuid-policy`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-development-container-identifiers`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.networkd.cellular_blocked.observe`
- `com.apple.networkd.fetch_details`
- `com.apple.networkd.modify_settings`
- `com.apple.networkd_privileged`
- `com.apple.private.SecureNetworking.ipsec_db`
- `com.apple.private.SecureNetworking.ipsec_ike`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.network.statistics`

**Other**

- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CoreTelephony.CommCenterHelper.allow`
- `com.apple.IPConfigurationService`
- `com.apple.MobileInternetSharing.allow`
- `com.apple.StatusKit.client`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.backboardd.launchapplications`
- `com.apple.callkit`
- `com.apple.coreaudio.allow-amr-decode`
- `com.apple.coreaudio.allow-amr-encode`
- `com.apple.developer.hardened-process`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.itunesstored.accounts`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.emergency_enabler`
- `com.apple.locationd.on_body_detection`
- `com.apple.locationd.private_info`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.callaudioservice`
- `com.apple.private.icfcallserver`
- `com.apple.private.lockdown.finegrained-get`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.power.notifications`
- `com.apple.private.skywalk.observe-stats`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process.hardened-heap`
- `com.apple.security.system-groups`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.storekit.client-override`
- `com.apple.timed`
- `com.apple.videoconference.camera`
- `com.apple.wifi.manager-access`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.CommCenter` (agent): `/System/Library/LaunchAgents/com.apple.CommCenter-osx.plist`

## Security history

- [CVE-2023-27936](https://support.apple.com/en-us/120945), fixed in macOS Ventura 13.3: An app may be able to cause unexpected system termination or write kernel memory.

## Discussion elsewhere

1. [CommCenter and WiFi Calling](https://forums.macrumors.com/threads/commcenter-and-wifi-calling.1942351) (MacRumors Forums): One user's battery drain and the FaceTime setting that stopped it.
2. [El Capitan CommCenter quit unexpectedly?](https://web.archive.org/web/20261119122237/https://discussions.apple.com/thread/7520833) (Apple Community, archived copy): Includes an OS X El Capitan crash report showing the same framework path.
3. [CommCenter process sustained \>100% CPU Load](https://web.archive.org/web/20261117182601/https://discussions.apple.com/thread/251453589) (Apple Community, archived copy): Reports sustained high CPU use, with no confirmed cause found.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CommCenter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CommCenter%3A%20&process=CommCenter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CommCenter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
