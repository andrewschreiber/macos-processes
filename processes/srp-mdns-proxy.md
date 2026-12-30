---
name: "srp-mdns-proxy"
summary: "Apple's SRP Advertising Proxy accepts service registrations from devices, such as Thread accessories, and advertises them locally with multicast DNS (Bonjour)."
summary_basis: documented
path: "/usr/libexec/srp-mdns-proxy"
kind: daemon
launchd_labels: ["com.apple.srp-mdns-proxy"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# srp-mdns-proxy

Apple's SRP Advertising Proxy accepts service registrations from devices, such as Thread accessories, and advertises them locally with multicast DNS (Bonjour).

macOS 15, 26, 27 · Not seen running yet · daemon, runs as \_mdnsresponder

[Web page with charts](https://usesour.com/docs/macos/srp-mdns-proxy)

## Is srp-mdns-proxy a virus?

The genuine srp-mdns-proxy is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.srp-mdns-proxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/srp-mdns-proxy`.

## Can I disable srp-mdns-proxy?

- Devices that register services through this Mac with SRP would probably no longer be advertised on the local network. ([github.com](https://github.com/apple-oss-distributions/mDNSResponder/blob/main/ServiceRegistration/srp-mdns-proxy.c), inferred)

## What does srp-mdns-proxy do?

SRP is the DNS-SD Service Registration Protocol, and the proxy's source is part of Apple's mDNSResponder project. No source found says when a Mac actively uses it.

**Starts.** On demand.

**Connected with.** Bonjour service discovery, Thread accessories.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 32, among them credentials and keys (2), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.srp-mdns-proxy.proxy`.
- **Network:** Apple's source shows that it listens for SRP registrations and publishes the registered services on the local network with mDNS. The project's border router guide says it also advertises reachability to the Thread network and, if necessary, provides an IPv6 prefix. That guide covers a Raspberry Pi, not a Mac.

<details><summary>All 32 entitlements</summary>

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.networkd_privileged`
- `com.apple.networkrelay.deviceMonitor`
- `com.apple.networkrelay.devices.read`
- `com.apple.networkrelay.xpcComm`
- `com.apple.private.network.reserved-port`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.application-identifier`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.mDNSResponder.dns-service-registration`
- `com.apple.mDNSResponder_Helper`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.pf.allow`
- `com.apple.private.ctr.thread`
- `com.apple.private.fillmore.AccessoryInfo.modification`
- `com.apple.private.fillmore.prefix.modification`
- `com.apple.private.fillmore.service.add`
- `com.apple.private.fillmore.service.remove`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.security.daemon-container`
- `com.apple.private.wpantund.service.xpc`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.exception.sysctl.read-write`
- `com.apple.security.ts.daemon-container`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.srp-mdns-proxy` (daemon): `/System/Library/LaunchDaemons/com.apple.srp-mdns-proxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [srp-mdns-proxy.c in Apple's mDNSResponder source](https://github.com/apple-oss-distributions/mDNSResponder/blob/main/ServiceRegistration/srp-mdns-proxy.c) (github.com): Apple's source code, with registration, lease and mDNS publishing logic.
2. [OpenThread Stub Network Border Router](https://third-party-mirror.googlesource.com/mDNSResponder/+/refs/heads/main/Documents/openthread-border-router.md) (third-party-mirror.googlesource.com): Border router guide with build and logging steps for a Raspberry Pi.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about srp-mdns-proxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=srp-mdns-proxy%3A%20&process=srp-mdns-proxy) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22srp-mdns-proxy%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
