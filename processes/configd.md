---
name: "configd"
summary: "Tracks the Mac's desired and actual network state, notifies apps of changes, and hosts agents for IP addresses, DNS, routes and proxies."
summary_basis: documented
path: "/usr/libexec/configd"
kind: daemon
launchd_labels: ["com.apple.configd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# configd

Tracks the Mac's desired and actual network state, notifies apps of changes, and hosts agents for IP addresses, DNS, routes and proxies.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/configd)

## Why is configd using so much CPU?

- A network connection that repeatedly fails, for example because of a wrong network configuration (2013 report). ([osxdaily.com](https://osxdaily.com/2013/09/30/configd-mac-os-x-fix/), reported)
- One macOS 14 user saw nearly 100% CPU, thousands of log messages per second and a freezing interface, with no confirmed cause. ([developer.apple.com](https://developer.apple.com/forums/thread/744432), reported, not rechecked)

## What you can do

- If Safari and curl cannot resolve names but dig can, set DNS servers manually for the active interface. **Risk:** Fragile when you change networks and tedious with many, says the author. Names known only to a local DNS server may stop resolving. ([wadetregaskis.com](https://wadetregaskis.com/dns-resolution-failures-in-macos-26-27), reported)
- For the same DNS fault, run: sudo killall -9 configd. The author calls the relief temporary. **Risk:** Force-quits a root system daemon. The author describes no side effects, but network connections may be interrupted. ([wadetregaskis.com](https://wadetregaskis.com/dns-resolution-failures-in-macos-26-27), reported)
- If VPN DNS queries leave through the physical interface on macOS 26, update macOS and ask the vendor for a Network Extension version. **Risk:** A VPN client change can need new approvals and settings. The reporter no longer saw the fault on a later macOS 26 version, but Apple confirmed no fix in the thread. ([developer.apple.com](https://developer.apple.com/forums/thread/812271), reported, not rechecked)

## Is configd a virus?

The genuine configd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.configd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/configd`.

## Can I disable configd?

- IP addresses are probably no longer set or renewed automatically. ([keith.github.io](https://keith.github.io/xcode-man-pages/configd.8.html), inferred)
- The default route, DNS and proxies probably no longer follow network changes. ([keith.github.io](https://keith.github.io/xcode-man-pages/configd.8.html), inferred)
- Apps probably stop getting network change notifications through the SCDynamicStore APIs. ([keith.github.io](https://keith.github.io/xcode-man-pages/configd.8.html), inferred)
- If configd hangs, the userspace watchdog can force a restart. A macOS 27.0 report shows a panic after 180 seconds without a check-in. ([developer.apple.com](https://developer.apple.com/forums/thread/853261), reported, not rechecked)

## What does configd do?

The System Configuration Daemon loads agents as bundles: IPConfiguration sets IPv4 and IPv6 addresses, IPMonitor picks the primary network service, and InterfaceNamer assigns names such as en0. Apps read its data through the SystemConfiguration framework, and launchd runs it as root and keeps it alive.

**Starts.** Kept running by launchd.

**Connected with.** Network settings, Wi-Fi and Ethernet, DNS and proxies, VPN, Computer name.

**History.** The man page says configd appeared in Mac OS X Public Beta.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.42 s in the first hour after startup |
| Wakeups, idle desktop | 22 in 30 minutes |
| Memory, login screen | 3.5 to 3.7 MB (4 runs) |
| CPU time, minimal VM image | 16.5 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 19, among them private user data (1), protected system storage (1), kernel and hardware (2), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** 12, for example `com.apple.SystemConfiguration.DNSConfiguration`, `com.apple.SystemConfiguration.IPMonitorControl`, `com.apple.SystemConfiguration.NetworkCategoryManager`.
- **Network:** IPConfiguration gets addresses on the local network through DHCP or BOOTP, DHCPv6 and IPv6 router advertisements.

<details><summary>All 19 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.rootless.volume.Preboot`

**Kernel and hardware**

- `com.apple.private.driverkit.driver-access`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.networkd.modify_settings`
- `com.apple.networkd_privileged`
- `com.apple.networking.ionetworkstack.user-client`
- `com.apple.private.network.management.control`
- `com.apple.private.network.management.data`
- `com.apple.private.network.ultraconstrained`

**Other**

- `com.apple.developer.hardened-process`
- `com.apple.private.IPConfigurationHelper.PvD`
- `com.apple.private.corewifi`
- `com.apple.private.necp.match`
- `com.apple.private.necp.policies`
- `com.apple.private.route.iflist.include-clat46`
- `com.apple.private.vfs.allow-low-space-writes`
- `com.apple.private.xpc.smd-job-submit`
- `com.apple.wlan.authentication`

</details>

## Files

- `/Library/Preferences/SystemConfiguration/preferences.plist`: Network configuration, computer and host names. ([source](https://keith.github.io/xcode-man-pages/configd.8.html))
- `/Library/Preferences/SystemConfiguration/NetworkInterfaces.plist`: Maps interfaces to BSD names such as en0. ([source](https://keith.github.io/xcode-man-pages/configd.8.html))
- `/System/Library/SystemConfiguration/`: Agent bundles that configd loads. ([source](https://keith.github.io/xcode-man-pages/configd.8.html))

## launchd jobs

- `com.apple.configd` (daemon): `/System/Library/LaunchDaemons/com.apple.configd.plist`

## Security history

- [CVE-2026-20639](https://support.apple.com/en-us/126348), fixed in macOS Tahoe 26.3: Processing a maliciously crafted string may lead to heap corruption.
- [CVE-2025-43395](https://support.apple.com/en-ie/125634), fixed in macOS Tahoe 26.1: An app may be able to access protected user data.
- [CVE-2025-43461](https://support.apple.com/en-ie/125634), fixed in macOS Tahoe 26.1: An app may be able to access protected user data.

## Discussion elsewhere

1. [macOS 27.0/27.0.1: nstat\_idle\_check vs. flow-divert UDP socket close lock-order deadlock causes configd watchdog panic](https://developer.apple.com/forums/thread/853261) (Apple Developer Forums, 2026-10): Panic analysis presenting configd as the victim of a kernel deadlock; an Apple engineer asks for a bug report.
2. [macOS Tahoe: IPMonitor incorrectly re-ranks interfaces causing VPN DNS leaks](https://developer.apple.com/forums/thread/812271) (Apple Developer Forums, 2026-01): Interface ranking logs, plus an Apple engineer on supported VPN designs and dynamic store writes.
3. [DNS resolution failures in macOS 26 & 27](https://wadetregaskis.com/dns-resolution-failures-in-macos-26-27) (wadetregaskis.com, 2026-10): The DNS fault and its workarounds; comments discuss Microsoft Defender as a possible cause.
4. [configd is locking up my machine constantly and spamming logs](https://developer.apple.com/forums/thread/744432) (Apple Developer Forums, 2024-01): Details of high CPU and log flooding on macOS 14, with no replies.
5. [configd: Fixing High CPU Usage Problems with the configd Process in Mac OS X](https://osxdaily.com/2013/09/30/configd-mac-os-x-fix/) (OS X Daily, 2013-09-30): Older advice on finding the app, printer or network setup that keeps configd busy.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about configd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=configd%3A%20&process=configd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22configd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
