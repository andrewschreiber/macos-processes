---
name: "racoon"
summary: "Negotiates and manages encryption keys for IPSec VPN tunnels, using the older IKE (ISAKMP/Oakley) protocol."
summary_basis: documented
path: "/usr/sbin/racoon"
kind: daemon
launchd_labels: ["com.apple.racoon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# racoon

Negotiates and manages encryption keys for IPSec VPN tunnels, using the older IKE (ISAKMP/Oakley) protocol.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/racoon)

## Why it gets busy

- An IPSec tunnel is being set up. The kernel's Security Policy Database usually triggers racoon to negotiate keys. ([keith.github.io](https://keith.github.io/xcode-man-pages/racoon.8.html), documented)
- An open tunnel renews its keys. A Mac OS X 10.6 write-up shows a generated lifetime of 3600 seconds, with rekeying after about 48 minutes. ([heimlicher.pages.dev](https://heimlicher.pages.dev/technology/fix-cisco-vpn-disconnections-mac-os-x-10.6.0-10.6.3), reported)

## What you can do

- For a failing L2TP over IPSec VPN, open System Settings \> VPN \> Info button \> Options, turn on Use verbose logging, reconnect, and read the log. **Risk:** Logs hold more VPN session detail. Turn it off afterward: one forum user on Ventura said the connection only worked with it off. ([support.apple.com](https://support.apple.com/guide/mac-help/mh119412/mac), documented)
- If an L2TP over IPSec VPN fails, create and save a VPN profile in Apple Configurator, then double-click it to install. Users reported success on Ventura and macOS 15.2. **Risk:** Did not work for everyone. Protect the saved profile, which can contain VPN credentials. ([developer.apple.com](https://developer.apple.com/forums/thread/707996?page=2), reported)

## Is racoon a virus?

The genuine racoon is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.racoon"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/racoon`.

## Can I disable racoon?

- IPSec tunnels that rely on racoon cannot be set up or renew their keys. This likely includes the built-in Cisco IPSec and L2TP over IPSec VPN types. (inferred)

**Supported way to turn it off.** System Settings \> VPN \> Info button next to the VPN \> Remove Configuration. This removes that VPN connection, not racoon.

## What does racoon do?

It runs as root from the launchd job com.apple.racoon, and its entitlements include access to the system keychain. IKEv2 connections log under NEIKEv2Provider instead, according to strongSwan's documentation.

**Starts.** On demand.

**Connected with.** Built-in Cisco IPSec VPN, L2TP over IPSec VPN, System Settings \> VPN.

**History.** The man page says racoon first appeared in the YIPS Yokogawa IPsec implementation.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 3, among them credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.SecureNetworking.IPSec`.
- **Listening sockets:** `Listeners`.
- **Network:** Negotiates keys with the VPN server or other IPSec peer. An older Apple sandbox profile allows local UDP ports 500 (IKE) and 4500 (NAT traversal).

<details><summary>All 3 entitlements</summary>

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Other**

- `com.apple.private.nehelper.privileged`

</details>

## Files

- `/private/etc/racoon/racoon.conf`: Default configuration file. ([source](https://keith.github.io/xcode-man-pages/racoon.8.html))
- `/private/etc/racoon/psk.txt`: Default pre-shared key file. It can hold secrets. ([source](https://keith.github.io/xcode-man-pages/racoon.8.html))
- `/var/run/racoon/`: Generated configuration for an active VPN server, named by its address. Reported on Mac OS X 10.6. ([source](https://heimlicher.pages.dev/technology/fix-cisco-vpn-disconnections-mac-os-x-10.6.0-10.6.3))
- `/private/var/run/racoon.sock`: Socket that an older Apple sandbox profile lets racoon write.

## Management profile keys

- `com.apple.vpn.managed: VPNType, IPSec`: Configures a VPN. The IPSec dictionary holds IPSec VPN settings, and Apple's example also uses it with VPNType L2TP. ([source](https://developer.apple.com/documentation/devicemanagement/vpn.md))
- `com.apple.configuration.network.vpn.ipsec`: Declaration for an IPSec VPN with a shared secret or certificate, available from macOS 27.0. ([source](https://developer.apple.com/documentation/devicemanagement/networkvpnipsec.md))

## launchd jobs

- `com.apple.racoon` (daemon): `/System/Library/LaunchDaemons/com.apple.racoon.plist`

## Security history

- [CVE-2020-3840](https://support.apple.com/en-us/HT210919), fixed in macOS Catalina 10.15.3: Loading a maliciously crafted racoon configuration file may lead to arbitrary code execution.

## Discussion elsewhere

1. [Workaround for disconnections of Cisco VPN in Mac OS X 10.6](https://heimlicher.pages.dev/technology/fix-cisco-vpn-disconnections-mac-os-x-10.6.0-10.6.3) (heimlicher.pages.dev, 2011-03-17): Explains old drops at 48 to 60 minutes, shows the generated configuration, and says 10.6.4 fixed the problem.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about racoon](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=racoon%3A%20&process=racoon) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22racoon%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
