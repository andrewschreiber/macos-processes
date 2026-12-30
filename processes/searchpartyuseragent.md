---
name: "searchpartyuseragent"
summary: "Probably the per-user half of Apple's Find My network, handling server communication and item work alongside the system daemon searchpartyd."
summary_basis: inferred
path: "/usr/libexec/searchpartyuseragent"
kind: agent
launchd_labels: ["com.apple.icloud.searchpartyuseragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# searchpartyuseragent

Probably the per-user half of Apple's Find My network, handling server communication and item work alongside the system daemon searchpartyd.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/searchpartyuseragent)

## Why is searchpartyuseragent using so much CPU?

- A one-time post-install task after a macOS update can cause a short burst. ([netmute.com](https://www.netmute.com/blog/what-is-searchpartyd-mac), reported)
- Estimating locations for the owner's nearby accessories, seen on one test Mac as the task OwnDevicePublish. ([netmute.com](https://www.netmute.com/blog/what-is-searchpartyd-mac), reported)
- One user on Sequoia saw 100 percent CPU with repeated "Unable to create token NSXPCConnection" errors in Console, after milder trouble since Ventura. The cause was not found. ([semicolons.org](https://semicolons.org/en/rolandsaven/stop-searchpartyuseragent-from-draining-your-macs-cpu/), reported)
- One user on macOS 13.0.1 reported memory use growing to more than 4 GB. ([discussions.apple.com](https://web.archive.org/web/20261116231757/https://discussions.apple.com/thread/255926084), reported, not rechecked)

**Normal or not?** One article based on a macOS 26.6 test Mac expects a short burst after an update, but not constant high CPU for days.

## What you can do

- In Console, filter for searchpartyuseragent and look for a repeating error, such as "Unable to create token NSXPCConnection", which may help tell an error loop from ordinary work. **Risk:** None to data. Diagnosis only; does not stop the load. ([semicolons.org](https://semicolons.org/en/rolandsaven/stop-searchpartyuseragent-from-draining-your-macs-cpu/), inferred)
- Sign out of the Apple Account, then restart the Mac. One user reported that this stopped the high CPU use, while turning off Find My alone did not. **Risk:** iCloud features, including Find My, stop on this Mac while signed out. That user needed iCloud, so did not keep this solution. ([semicolons.org](https://semicolons.org/en/rolandsaven/stop-searchpartyuseragent-from-draining-your-macs-cpu/), reported)

## Is searchpartyuseragent a virus?

The genuine searchpartyuseragent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.icloud.searchpartyuseragent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/searchpartyuseragent`.

## Can I disable searchpartyuseragent?

- Probably Find My server communication for the logged-in user. ([ar5iv.labs.arxiv.org](https://ar5iv.labs.arxiv.org/html/2103.02282), inferred)
- Pairing, sharing and locating Find My items from this Mac, judging by its launchd services. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All \> Find My Mac \> Turn Off. This also removes Activation Lock. The process may still run for other Find My work.

## What does searchpartyuseragent do?

Researchers who reverse-engineered offline finding in 2021 reported that searchpartyd runs as root and is the main daemon. On macOS, some of its work, such as server communication, is moved to searchpartyuseragent to support several users on one Mac. The launchd job registers services for beacon management, pairing, location fetching and item sharing. Apple's man page only calls it the searchparty user agent and says users should not run it manually.

**Starts.** On demand.

**Connected with.** Find My app, Find My Mac, Find My network (offline finding), AirTag and other Find My items, Item sharing in Find My.

**History.** A 2021 research paper already describes this process on macOS. It says the split from searchpartyd supports several users on one Mac, which iOS does not need.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0.08 s in 30 minutes, 0.58 s in the first hour after startup |
| Wakeups, idle desktop | 359 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 68, among them private user data (1), protected system storage (1), credentials and keys (2), Network and iCloud (24). They show what it may do, not what it does.
- **Mach services:** 14, for example `com.apple.aps.searchpartyuseragent`, `com.apple.icloud.searchparty.delegatedlocationpublish.items`, `com.apple.icloud.searchparty.locationfetch.items`.
- **Network:** Researchers in 2021 documented HTTPS requests to gateway.icloud.com for submitting and fetching Find My location reports, handled partly by this process on macOS. Its entitlements also cover Apple push notifications, CloudKit and Apple's identity messaging service (IDS).

<details><summary>All 68 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.SearchParty`

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.sik.access`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-services`
- `com.apple.icloud.findmydeviced.access`
- `com.apple.icloud.findmydeviced.localfindable`
- `com.apple.icloud.findmydeviced.localfindable.searchparty`
- `com.apple.icloud.fmfd.access`
- `com.apple.icloud.fsd.access`
- `com.apple.icloud.searchpartyd.access`
- `com.apple.icloud.searchpartyd.btFinding.access`
- `com.apple.icloud.searchpartyd.useragentdaemoninternal`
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
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.system`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.findmy.findmybeaconingd.push`
- `com.apple.findmy.findmylocate.fenceservice`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.locationd.effective_bundle`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.ckks`
- `com.apple.private.communicationsfilter`
- `com.apple.private.corespotlight.bundleid`
- `com.apple.private.familycircle`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.searchparty.DirectScannerActivationContext`
- `com.apple.searchparty.DirectScannerMonitor`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.system-container`
- `com.apple.security.system-groups`
- `com.apple.spaceattribution.private`
- `com.apple.timed`
- `com.apple.wirelessproxd-object-discovery`
- `platform-application`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.icloud.searchpartyuseragent.plist`: The launchd job that starts the agent in each login session. ([source](https://www.netmute.com/blog/what-is-searchpartyd-mac))
- `~/Library/com.apple.icloud.searchpartyd/`: Find My data folder, including an OwnedBeacons folder with encrypted .record files. The path was reported in 2024 and may differ in newer versions. ([source](https://gist.github.com/YeapGuy/f473de53c2a4e8978bc63217359ca1e4))

## Management profile keys

- `allowFindMyDevice`: In the com.apple.applicationaccess payload, false disables Find My Device in the Find My app. macOS 10.15 and later. Apple does not say that it stops this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.icloud.searchpartyuseragent` (agent): `/System/Library/LaunchAgents/com.apple.icloud.searchpartyuseragent.plist`

## Security history

- [CVE-2020-9986](https://support.apple.com/103037), fixed in macOS Catalina 10.15.7: A malicious application may be able to read sensitive location information. Apple names the component Find My, not this process.

## Discussion elsewhere

1. [searchpartyd on Mac: What It Is and Why It Goes Online](https://www.netmute.com/blog/what-is-searchpartyd-mac) (NetMute, 2026-12-06): Log observations from a macOS 26.6 Mac. The publisher sells a Mac firewall, so weigh its blocking advice accordingly.
2. [Stop searchpartyuseragent from draining your Mac's CPU](https://semicolons.org/en/rolandsaven/stop-searchpartyuseragent-from-draining-your-macs-cpu/) (semicolons.org, 2024-11-17): One user's long CPU investigation. Its workaround turns off SIP, which the author warns weakens security.
3. [Who Can Find My Devices? Security and Privacy of Apple's Crowd-Sourced Bluetooth Location Tracking System](https://ar5iv.labs.arxiv.org/html/2103.02282) (arXiv (ar5iv), 2021): Technical study of Apple's offline finding: keys, Bluetooth advertisements, servers, security and privacy.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about searchpartyuseragent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=searchpartyuseragent%3A%20&process=searchpartyuseragent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22searchpartyuseragent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
