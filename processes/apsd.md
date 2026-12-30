---
name: "apsd"
summary: "Keeps the Mac connected to the Apple Push Notification service (APNs) for apps, Apple services and device management."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ApplePushService.framework/apsd"
kind: daemon
launchd_labels: ["com.apple.apsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# apsd

Keeps the Mac connected to the Apple Push Notification service (APNs) for apps, Apple services and device management.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/apsd)

## Why it gets busy

- A network that blocks both TCP 5223 and 443, or decrypts the traffic, probably prevents a connection, and repeated attempts may follow. ([support.apple.com](https://support.apple.com/en-us/102266), inferred)

**Normal or not?** A lasting connection to Apple servers on TCP port 5223, or 443 as fallback, is expected. In macOS 27 virtual machines, the apsd log line \\"failed to obtain a BAA cert\\" marks a known failure.

## What you can do

- If push or MDM enrollment fails in a macOS 27.0 to 27.2 virtual machine, update the guest to macOS 27.3, where Apple lists the fix. **Risk:** Full system update; test the new image before rollout. ([support.apple.com](https://support.apple.com/en-us/148830), documented)
- On a managed network, allow outbound TCP 5223, with 443 as fallback, to 17.0.0.0/8. Proxies must pass the traffic without decrypting it. **Risk:** Opens outbound access to Apple's whole address block; Apple also lists narrower ranges. ([support.apple.com](https://support.apple.com/en-us/102266), documented)
- If pushes arrive late or are discarded as offline, try another network and turn off VPNs and proxies, as Apple staff suggested for apsd connection losses. **Risk:** No VPN protection while it is off. One reporter had the problem without any VPN or proxy. ([developer.apple.com](https://developer.apple.com/forums/thread/803246), reported, not rechecked)
- To collect evidence, set APSWriteLogs to TRUE and APSLogLevel to 7 in /Library/Preferences/com.apple.apsd, run sudo killall apsd, and filter Console on com.apple.apsd. **Risk:** Push drops briefly on restart. Turn the extra logging off afterward. Apple wrote these steps for Profile Manager in macOS Server. ([support.apple.com](https://support.apple.com/en-au/102009), documented)

## Is apsd a virus?

The genuine apsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.apsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ApplePushService.framework/apsd`.

## Can I disable apsd?

- Push notifications do not arrive, because they need a persistent connection to APNs. ([support.apple.com](https://support.apple.com/en-us/102266), documented)
- Device management cannot reach the Mac by push. In affected virtual machines, only the enrollment profile installed. ([derflounder.wordpress.com](https://derflounder.wordpress.com/2026/09/15/enrolling-macos-golden-gate-27-0-0-virtual-machines-with-mdm-servers-does-not-work-correctly/), reported)
- Apple Account sign-in in Xcode can fail: one report found apsd disabled in a VM image, leaving no push token. ([github.com](https://github.com/openai/tart/issues/1420), reported)
- iMessage probably stops sending, because its messages pass through apsd. ([nowsecure.com](https://www.nowsecure.com/blog/2021/01/27/reverse-engineering-imessage-leveraging-the-hardware-to-protect-the-software/), inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does apsd do?

launchd starts apsd, part of the ApplePushService framework, as root at load and keeps it alive; its man page says it has no configuration options and should not be run by hand. Researchers who traced iMessage in 2021 found that messages pass from Messages through imagent and identityservicesd to apsd, and macOS 27 logs show it obtaining a device identity certificate before connecting to APNs.

**Starts.** At startup, restarted under conditions.

**Connected with.** Push notifications from apps, Messages (iMessage), Device management (MDM), Apple Account sign-in, CloudKit change notifications.

**History.** The man page is dated February 10, 2009. Push did not work in virtual machines in macOS 27.0 to 27.2; Apple lists the fix in macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.1 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.84 s in the first hour after startup |
| Wakeups, idle desktop | 94 in 30 minutes |
| Memory, login screen | 4.5 to 4.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 23, among them credentials and keys (4), kernel and hardware (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.apsd`.
- **Network:** Connects to \*.push.apple.com on TCP 5223, or TCP 443 during activation and as fallback. Researchers saw host names of the form number-courier.push.apple.com. Apple recommends allowing 17.0.0.0/8.

<details><summary>All 23 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.sik.access`
- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.iokit.interactive-push`

**Network and iCloud**

- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.ids.region-store`
- `com.apple.private.network.socket-delegate`

**Other**

- `com.apple.PerfPowerServices.data-donation`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.necp.match`
- `com.apple.private.timed.sources`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.system-groups`
- `com.apple.timed`

</details>

## Files

- `/Library/Preferences/com.apple.apsd.plist`: Preferences domain for the debug logging keys APSWriteLogs and APSLogLevel in Apple's support steps. ([source](https://support.apple.com/en-au/102009))

## launchd jobs

- `com.apple.apsd` (daemon): `/System/Library/LaunchDaemons/com.apple.apsd.plist`

## Security history

- [CVE-2024-44130](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app with root privileges may be able to access private information. Apple names the component APNs, not this process.

## Discussion elsewhere

1. [Unable to enrol macOS 27 beta VMs in to Jamf](https://developer.apple.com/forums/thread/840500) (Apple Developer Forums, 2026): Full log chain of the VM push failure, an Apple engineer's replies, and user reports on each release.
2. [Enrolling macOS Golden Gate virtual machines with MDM servers now works as of 27.3.0](https://derflounder.wordpress.com/2026/12/16/enrolling-macos-golden-gate-virtual-machines-with-mdm-servers-now-works-as-of-27-3-0/) (Der Flounder, 2026-12-16): Shows apsd logs from a working 27.3 VM next to the earlier failure.
3. [Xcode / Apple Account sign-in fails in macOS 27.2 guest: apsd disabled in image, and apsd can't get a BAA identity](https://github.com/openai/tart/issues/1420) (GitHub, 2026-11-08): For image builders: separates a disabled apsd job from the macOS bug and compares two guest versions.
4. [\[Mac\] CloudKit CKQuerySubscription silent push notifications not arriving](https://developer.apple.com/forums/thread/816350) (Apple Developer Forums, 2026-02): Silent CloudKit pushes stall on Macs since Sonoma. An Apple engineer calls it most likely a bug.
5. [Push notification MacOS "discarded as device was offline"](https://developer.apple.com/forums/thread/803246) (Apple Developer Forums, 2025-10): Apple staff confirm a somewhat known issue where apsd cannot hold its connection on some networks.

## What is missing

A supported way to turn it off.

Do you know more, or did you see it misbehave? [Open an issue about apsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=apsd%3A%20&process=apsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22apsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
