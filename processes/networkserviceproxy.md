---
name: "networkserviceproxy"
summary: "Distributes settings for Apple's built-in network proxy, which researchers link to iCloud Private Relay, and sometimes carries the proxied traffic."
summary_basis: documented
path: "/usr/libexec/networkserviceproxy"
kind: agent
launchd_labels: ["com.apple.networkserviceproxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# networkserviceproxy

Distributes settings for Apple's built-in network proxy, which researchers link to iCloud Private Relay, and sometimes carries the proxied traffic.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud Private Relay, Safari, Apple Intelligence (Private Cloud Compute), Limit IP address tracking |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about networkserviceproxy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22networkserviceproxy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=networkserviceproxy%3A%20&process=networkserviceproxy) |

## What it does

The man page calls it the control plane of the NetworkServiceProxy framework. It runs as a launchd agent for the logged-in user, with a separate Mach service for fetching tokens.

**History.** The man page is dated March 3, 2017, before iCloud Private Relay (macOS 12.0.1 or later). Researchers report that macOS 26.2 moved the Apple Intelligence tokens from the login to the iCloud keychain after they disclosed a token theft attack.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.networkserviceproxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/networkserviceproxy`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0.5 s in 30 minutes, 2.3 s in the first hour after startup |
| Wakeups, idle desktop | 355 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple services that depend on the NetworkServiceProxy configuration would probably stop getting updates. (inferred)
- Apple Intelligence requests to Private Cloud Compute would probably fail once stored tokens run out. ([inferred](https://arxiv.org/html/2605.24239))
- iCloud Private Relay would probably stop working or refreshing. ([inferred](https://arxiv.org/html/2604.15637v1))

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> Private Relay. This turns off only Private Relay, not the process.

## Why it gets busy

- Downloading the configuration and processing client feedback. (documented)
- Carrying traffic for some clients, per the man page. (documented)
- Fetching Private Cloud Compute tokens for Apple Intelligence requests. ([reported](https://arxiv.org/html/2605.24239))
- One user on macOS 12.2.1 reported that it and logd ran constantly at 100% of CPU time; the thread listing shows no cause. ([reported](https://web.archive.org/web/20261118131108/https://discussions.apple.com/thread/253746198), not rechecked)

## What you can do

- To test whether Private Relay is involved, open System Settings, \[your name\], iCloud, Private Relay, and choose Turn Off Until Tomorrow. **Risk:** Safari loses Private Relay's added privacy until it turns back on automatically within 24 hours. ([documented](https://support.apple.com/guide/mac-help/use-icloud-private-relay-mchlecadabe0/mac))
- If only one network is affected, open System Settings, Network, select the service, click Details and turn off Limit IP address tracking. **Risk:** Turns off Private Relay for that network on every device where it is enabled. ([documented](https://support.apple.com/en-ie/102022))
- Network admins who must block Private Relay should return NXDOMAIN or an empty DNS answer for mask.icloud.com and mask-h2.icloud.com, not silently drop packets. **Risk:** Users are told to turn off Private Relay for the network or choose another; dropped packets or DNS timeouts can cause delays. ([documented](https://developer.apple.com/support/prepare-your-network-for-icloud-private-relay/))

## What it can reach

- **Entitlements:** 38, among them protected system storage (1), credentials and keys (2), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.networkserviceproxy`, `com.apple.networkserviceproxy.fetch-token`.
- **Network:** The man page says it downloads its configuration from the internet; an unofficial client project names mask-api.icloud.com as the host. Apple lists mask.icloud.com and mask-h2.icloud.com for Private Relay, which uses QUIC on port 443.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.networkserviceproxy`

**Credentials and keys:** `com.apple.keystore.sik.access`, `keychain-access-groups`

**Network and iCloud:** `com.apple.developer.networking.networkextension`, `com.apple.network.multipath-tcp`, `com.apple.networkd_privileged`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.private`, `com.apple.locationd.effective_bundle`, `com.apple.mDNSResponder.dnsproxy`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canmapbundleidtouuid`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corewifi`, `com.apple.private.neagent`, `com.apple.private.necp.match`, `com.apple.private.necp.policies`, `com.apple.private.nehelper.privileged`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.rtcreportingd`, `com.apple.private.skywalk.observe-stats`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.privatecloudcompute.serverEnvironment`, `com.apple.proactive.eventtracker`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.shared-preference.read`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.symptom_diagnostics.report`, `com.apple.transparency.privateCloudCompute`, `com.apple.trial.client`

</details>

## Files

- `~/Library/Preferences/com.apple.networkserviceproxy.plist`: Per-user preferences; Kolide reports that they store the Private Relay on or off state in encoded form. ([source](https://www.kolide.com/features/checks/mac-disable-icloud-private-relay))

## Management profile keys

- `allowCloudPrivateRelay`: In the com.apple.applicationaccess payload, false disables iCloud Private Relay (macOS 12.0 or later). Apple has deprecated support on unsupervised devices and with Managed Apple Accounts. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.networkserviceproxy` (agent): `/System/Library/LaunchAgents/com.apple.networkserviceproxy-osx.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Too Private to Tell: Practical Token Theft Attacks on Apple Intelligence](https://arxiv.org/html/2604.15637v1) (arXiv, 2026-04-17): Explains the token-fetching service, the theft risk and the macOS 26.2 change.
2. [Unlocking Apple's Private Cloud Compute: An Analysis of Privacy-Preserving Artificial Intelligence](https://arxiv.org/html/2605.24239) (arXiv, 2026): Shows how the process supplies Private Cloud Compute tokens and where they are kept.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss networkserviceproxy

Seen it use too much CPU, or know what is missing here? [Open an issue about networkserviceproxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=networkserviceproxy%3A%20&process=networkserviceproxy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22networkserviceproxy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/networkserviceproxy.md)
