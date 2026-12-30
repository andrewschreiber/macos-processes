---
name: "AMPDeviceDiscoveryAgent"
summary: "Discovers iPhones, iPads and iPods attached to the Mac, so that Finder can show and sync them."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AMPDevices.framework/Versions/A/Support/AMPDeviceDiscoveryAgent"
kind: agent
launchd_labels: ["com.apple.AMPDeviceDiscoveryAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AMPDeviceDiscoveryAgent

Discovers iPhones, iPads and iPods attached to the Mac, so that Finder can show and sync them.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iPhone, iPad and iPod in the Finder sidebar, Finder device sync, Show this iPhone when on Wi-Fi |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AMPDeviceDiscoveryAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPDeviceDiscoveryAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPDeviceDiscoveryAgent%3A%20&process=AMPDeviceDiscoveryAgent) |

## What it does

Apple's man page calls it a per-user daemon with no configuration options that users should not run by hand. launchd runs it as the logged-in user, and it offers Mach services to other processes.

**History.** The man page is dated December 6, 2018. A 2019 article calls its companion, AMPDevicesAgent, new in macOS Catalina, when device sync moved from iTunes to Finder.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AMPDeviceDiscoveryAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AMPDevices.framework/Versions/A/Support/AMPDeviceDiscoveryAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Finder would probably stop noticing connected iPhones, iPads and iPods. (inferred)
- Finder sync and local backup would probably fail, because the device must be found first. (inferred)

**Supported way to turn it off.** Wi-Fi discovery only, per device: Finder \> select the device \> General \> clear \\"Show this \[device\] when on Wi-Fi\\" \> Apply. USB devices still appear.

## Why it gets busy

- An iPhone, iPad or iPod is attached to the Mac. (inferred)
- Devices come and go on Wi-Fi. One blog author read a log entry from this process as a wireless disconnect. ([reported](https://georgegarside.com/blog/macos/stop-finder-opening-when-connecting-iphone/))
- Its device listener fails to start. One Big Sur log shows the same three errors about every five seconds. ([reported](https://www.insanelymac.com/forum/topic/349932-big-sur-crashes-few-minutes-after-loggin-in/))

**Normal or not?** According to one technical blog, a device disconnect log entry can simply mean that a device left Wi-Fi. It does not by itself point to an external drive problem.

## What you can do

- If the log entries come from Wi-Fi devices, connect each one, select it in Finder, click General, clear "Show this \[device\] when on Wi-Fi", then click Apply. This may not stop every entry. **Risk:** No Wi-Fi sync; Finder sync needs a cable. ([inferred](https://support.apple.com/guide/mac-help/wi-fi-syncing-mchlada1d602/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 21, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.amp.devicediscoveryd`, `com.apple.amp.devicediscoveryd.devicesagentevents`.
- **Network:** One technical blog says it finds devices on local Wi-Fi when the Finder option is on. Its entitlements also allow outgoing connections, but no source found lists the servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.mobilesync.heritable`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.PairingManager.Read`, `com.apple.PairingManager.RemovePeer`, `com.apple.PairingManager.Write`, `com.apple.amp.devices.client`, `com.apple.application-identifier`, `com.apple.cdp.recoverykey`, `com.apple.private.DeviceSupportUpdater.requestor`, `com.apple.private.applemediaservices`, `com.apple.private.fpsd.client`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.app-sandbox`, `com.apple.security.device.usb`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.security.temporary-exception.yasb`

</details>

## launchd jobs

- `com.apple.AMPDeviceDiscoveryAgent` (agent): `/System/Library/LaunchAgents/com.apple.AMPDeviceDiscoveryAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AMPDevicesAgent explained](https://georgegarside.com/blog/macos/stop-finder-opening-when-connecting-iphone/) (George Garside, 2019-12-13): Mainly about AMPDevicesAgent. Says this process discovers devices over Wi-Fi. A comment discusses one of its log entries.
2. [Big Sur crashes few minutes after loggin in](https://www.insanelymac.com/forum/topic/349932-big-sur-crashes-few-minutes-after-loggin-in/) (InsanelyMac, 2021-12-12): Shows the exact errors when the device listener cannot start. The thread has no replies or fix.
3. [How do I silence AMPDeviceDiscoveryAgent entries in Console](https://forums.macrumors.com/threads/how-do-i-silence-ampdevicediscoveryagent-entries-in-console.2423226/) (MacRumors Forums): A user asks how to silence repeated disconnect entries in Console.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss AMPDeviceDiscoveryAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AMPDeviceDiscoveryAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPDeviceDiscoveryAgent%3A%20&process=AMPDeviceDiscoveryAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPDeviceDiscoveryAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ampdevicediscoveryagent.md)
