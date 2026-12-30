---
name: "bosUpdateProxy"
summary: "Probably passes software updates from macOS to bridgeOS, the separate system that runs on Apple T-series chips such as the T2."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/BridgeOSSoftwareUpdate.framework/Support/bosUpdateProxy"
kind: daemon
launchd_labels: ["com.apple.bridgeOSUpdateProxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bosUpdateProxy

Probably passes software updates from macOS to bridgeOS, the separate system that runs on Apple T-series chips such as the T2.

macOS 13 to 27 · Not seen running yet · daemon, runs as \_softwareupdate

[Web page with charts](https://usesour.com/docs/macos/bosupdateproxy)

## Why it gets busy

- Users report large amounts of sent data in Activity Monitor, about 439 MB in one snapshot, with no confirmed cause. ([discussions.apple.com](https://web.archive.org/web/20261116204039/https://discussions.apple.com/thread/254928961), reported, not rechecked)
- A bridgeOS update may be in progress. Data passed to the chip over an internal network link could count as sent traffic. (inferred)

## Is bosUpdateProxy a virus?

The genuine bosUpdateProxy is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.bosUpdateProxy"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BridgeOSSoftwareUpdate.framework/Support/bosUpdateProxy`.

## Can I disable bosUpdateProxy?

- bridgeOS updates delivered through macOS would probably fail on Macs with a T-series chip. (inferred)

**`launchctl disable`** (`com.apple.bridgeOSUpdateProxy`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does bosUpdateProxy do?

It is a launchd daemon inside Apple's private BridgeOSSoftwareUpdate framework, and it runs as the \_softwareupdate user. It links RemoteXPC and RemoteServiceDiscovery and has an entitlement for a restricted coprocessor network, so it probably talks to a service on the chip. It also has NFC hardware entitlements, whose purpose here is not known. No Apple document that explains this process was found.

**Starts.** On demand.

**Connected with.** Software Update, bridgeOS firmware on Macs with an Apple T-series chip.

**History.** A third-party entitlement database lists it in macOS 15, without com.apple.private.necp.drop\_all\_bypass, which the macOS 27.3 copy has.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 8, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.bridgeOSUpdateProxy`.
- **Network:** Probably connects to the Mac's own T-series chip over an internal link, based on its RemoteXPC framework and coprocessor network entitlement. Forum users also report outgoing traffic, but no source found confirms its destination or contents.

<details><summary>All 8 entitlements</summary>

**Network and iCloud**

- `com.apple.private.network.intcoproc.restricted`

**Other**

- `application-identifier`
- `bridgeOSUpdated-access-allowed`
- `com.apple.diagnosticd.diagnostic`
- `com.apple.nfcd.hwmanager`
- `com.apple.private.necp.drop_all_bypass`
- `com.apple.private.stockholm.allow`
- `com.apple.private.stockholm.remoteservice`

</details>

## launchd jobs

- `com.apple.bridgeOSUpdateProxy` (daemon): `/System/Library/LaunchDaemons/com.apple.bridgeOSUpdateProxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [J's Entitlement DataBase](https://newosxbook.com/ent.php?exec=bosUpdateProxy&osVer=MacOS15) (newosxbook.com): Lists the macOS 15 entitlements.
2. [What is bosUpdateProxy uploading?](https://web.archive.org/web/20261116204039/https://discussions.apple.com/thread/254928961) (discussions.apple.com, archived copy): Users discuss large amounts of sent data, with no confirmed cause.
3. [What is "bosUpdateProxy" process in Activity Monitor and why are there many packets sent? Can I fix this?](https://web.archive.org/web/20261113190722/https://discussions.apple.com/thread/250607874) (discussions.apple.com, archived copy): Another user reports many sent packets.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about bosUpdateProxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bosUpdateProxy%3A%20&process=bosUpdateProxy) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bosUpdateProxy%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
