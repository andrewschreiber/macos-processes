---
name: "mDNSResponder"
summary: "Looks up and caches DNS names for apps, and runs Bonjour, which finds and advertises services on the local network."
summary_basis: documented
path: "/usr/sbin/mDNSResponder"
kind: daemon
launchd_labels: ["com.apple.mDNSResponder.reloaded"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mDNSResponder

Looks up and caches DNS names for apps, and runs Bonjour, which finds and advertises services on the local network.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_mdnsresponder

[Web page with charts](https://usesour.com/docs/macos/mdnsresponder)

## Why is mDNSResponder using so much CPU?

- Blocked iCloud Private Relay names. One Pi-hole user on macOS 15.2 saw high CPU and failed sleep with mask.icloud.com blocked; another with the same block did not. ([discourse.pi-hole.net](https://discourse.pi-hole.net/t/solution-pihole-and-high-mac-cpu-usage-failed-sleep-on-mdnsresponder/75064), reported)
- AlwaysAppendSearchDomains is on, which the man page says creates extra DNS traffic and hurts battery life. (documented)

**Normal or not?** DNS traffic usually comes from this process, not the app that asked. If dig or nslookup works but Safari and curl cannot resolve names, the system lookup path is failing, not the DNS server.

## What you can do

- For stale DNS answers, clear the cache: sudo killall -HUP mDNSResponder (for OS X 10.10.4 or later, per Apple's archived article). **Risk:** Cached answers are lost. ([support.apple.com](https://support.apple.com/en-tm/101481), documented)
- If lookups fail on macOS 27 while dig works, check for a bogus "::" DNS server. One user on 27.2 fixed this by setting DNS servers by hand. **Risk:** Network-supplied DNS servers go unused, so internal names, VPNs or public Wi-Fi sign-in pages may fail. ([wadetregaskis.com](https://wadetregaskis.com/dns-resolution-failures-in-macos-26-27/), reported)
- If CPU is high behind Pi-hole, set BLOCK\_ICLOUD\_PR to false so mask.icloud.com resolves. **Risk:** Safari lookups from devices on that network may bypass Pi-hole filtering through iCloud Private Relay. ([discourse.pi-hole.net](https://discourse.pi-hole.net/t/solution-pihole-and-high-mac-cpu-usage-failed-sleep-on-mdnsresponder/75064), reported)
- If DNS dies after sleep with Microsoft Defender installed, check for a newer build. One user saw failures stop when Defender was removed and return when it was reinstalled. **Risk:** Removing or changing Defender reduces protection and may break company policy. Ask the IT admin first. One commenter says Microsoft blamed Defender, but the page does not confirm that a newer build helps. ([wadetregaskis.com](https://wadetregaskis.com/dns-resolution-failures-in-macos-26-27/), reported)

## Is mDNSResponder a virus?

The genuine mDNSResponder is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mDNSResponder"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/mDNSResponder`.

## Can I disable mDNSResponder?

- System DNS lookups fail, so browsers and most apps cannot reach servers by name. (inferred)
- Bonjour discovery probably stops, which may affect AirPlay, Home Sharing and printer discovery. ([support.apple.com](https://support.apple.com/103229), inferred)

**Supported way to turn it off.** Turns off only Bonjour advertising: sudo defaults write /Library/Preferences/com.apple.mDNSResponder.plist NoMulticastAdvertisements -bool true, then reboot. Some apps may stop working properly.

## What does mDNSResponder do?

It starts at boot and runs as the \_mdnsresponder user.

**Starts.** On demand.

**Connected with.** Bonjour, DNS lookups in Safari and other apps, AirPlay, Printer discovery, Home Sharing.

**History.** First appeared in Mac OS X 10.2 Jaguar. OS X 10.10 Yosemite replaced it with discoveryd, which users linked to many network bugs, until 10.10.4 restored it in June 2015.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0.14 s in 30 minutes, 1 s in the first hour after startup |
| Wakeups, idle desktop | 631 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3 to 3.2 MB (4 runs) |
| CPU time, minimal VM image | 7.04 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 44, among them credentials and keys (1), kernel and hardware (3), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.dnssd.service`, `com.apple.mDNSResponder.control`, `com.apple.mDNSResponder.log_utility`.
- **Listening sockets:** `Listeners`.
- **Network:** Uses UDP port 5353 for Multicast DNS and queries the configured DNS servers. It also queries \_dns.resolver.arpa to see if a server offers encrypted DNS, and can upgrade to DNS over HTTPS or TLS.

<details><summary>All 44 entitlements</summary>

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.iokit.wakerequest`
- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.networkd_privileged`
- `com.apple.private.SCNetworkConnection-proxy-user`
- `com.apple.private.network.awdl.restricted`
- `com.apple.private.network.delegation-whitelist`
- `com.apple.private.network.management.control`
- `com.apple.private.network.management.data`
- `com.apple.private.network.reserved-port`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.network.tcp.info`
- `com.apple.private.network.ultraconstrained`
- `com.apple.private.networkextension.configuration`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `com.apple.BTServer.allowRestrictedServices`
- `com.apple.BTServer.appleMfgDataAdvertising`
- `com.apple.BTServer.appleMfgDataScanner`
- `com.apple.BTServer.le.att`
- `com.apple.DeviceAccess`
- `com.apple.StatusKit.presence.clientID`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.SystemConfiguration.trailing-edge-agent`
- `com.apple.bluetooth.system`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.hardened-process.hardened-heap`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.mDNSResponder_Helper`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corewifi`
- `com.apple.private.dnssd.cache-only`
- `com.apple.private.ip-domain-table`
- `com.apple.private.necp.match`
- `com.apple.private.necp.policies`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.snhelper`
- `com.apple.private.validated-resolver`
- `com.apple.symptom_analytics.delegate_symptom`
- `com.apple.wifi.manager-access`
- `com.apple.wifip2pd`

</details>

## Files

- `/Library/Preferences/com.apple.mDNSResponder.plist`: Holds the optional AlwaysAppendSearchDomains and NoMulticastAdvertisements keys. Changes need a reboot.

## Management profile keys

- `com.apple.dnsSettings.managed: DNSSettings > DNSProtocol`: Sets the encrypted DNS transport: HTTPS or TLS. ([source](https://support.apple.com/guide/deployment/dep86469ba99/web))
- `com.apple.dnsSettings.managed: DNSSettings > ServerURL`: Sets the https:// URL of the DNS over HTTPS server; required for HTTPS. ([source](https://support.apple.com/guide/deployment/dep86469ba99/web))

## launchd jobs

- `com.apple.mDNSResponder.reloaded` (daemon): `/System/Library/LaunchDaemons/com.apple.mDNSResponder.plist`

## Security history

- [CVE-2026-64724](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: An attacker on the local network may be able to cause a denial-of-service.
- [CVE-2026-43806](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: A local attacker may be able to cause a denial of service.
- [CVE-2026-43668](https://support.apple.com/en-us/127115), fixed in macOS Tahoe 26.5: A remote attacker may be able to cause unexpected system termination or corrupt kernel memory.
- [CVE-2026-43666](https://support.apple.com/en-us/127115), fixed in macOS Tahoe 26.5: An attacker on the local network may be able to cause a denial-of-service.
- [CVE-2025-31222](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: A user may be able to elevate privileges.

## Discussion elsewhere

1. [macOS 26 breaks /etc/resolver/ supplemental DNS for custom TLDs](https://gist.github.com/adamamyl/81b78eced40feae50eae7c4f3bec1f5a) (GitHub Gist, 2026-03): For developers with private domains: a reproduction and resolver file changes that worked for some commenters.
2. [\[macOS 27.2\]: System-Wide DNS Resolution Failures After Sleep/Wake – mDNSResponder and NETransparentProxyProvider](https://developer.apple.com/forums/thread/856056) (Apple Developer Forums, 2026-11): Spindumps show the resolver queue waiting in the kernel after wake. An Apple engineer asks whether a content filter is key.
3. [DNS resolution failures in macOS 26 & 27](https://wadetregaskis.com/dns-resolution-failures-in-macos-26-27/) (wadetregaskis.com, 2026-10): Compares workarounds for failed lookups, with comments on Defender, configd and later macOS 27 builds.
4. [Solution: PiHole and high Mac CPU Usage, failed sleep on mDNSResponder](https://discourse.pi-hole.net/t/solution-pihole-and-high-mac-cpu-usage-failed-sleep-on-mdnsresponder/75064) (Pi-hole Userspace, 2025-01-09): One user traces high CPU and failed sleep to blocked Private Relay names; one reply dissents.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about mDNSResponder](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mDNSResponder%3A%20&process=mDNSResponder) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mDNSResponder%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
