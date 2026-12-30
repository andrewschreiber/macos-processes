---
name: "online-auth-agent"
summary: "Reported, on iPhones rather than Macs, to ask an Apple server whether a developer-signed app and its profile may run."
summary_basis: reported
path: "/usr/libexec/online-auth-agent"
kind: daemon
launchd_labels: ["com.apple.online-auth-agent.xpc"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# online-auth-agent

Reported, on iPhones rather than Macs, to ask an Apple server whether a developer-signed app and its profile may run.

macOS 14, 15, 26, 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/online-auth-agent)

## Why it gets busy

- Probably the first launch of an app signed with a development or ad hoc profile. Apple documents this check for iOS, iPadOS and tvOS apps from teams created after June 6, 2021, without naming this process. ([developer.apple.com](https://developer.apple.com/help/account/manage-provisioning-profiles/provisioning-profile-updates/), inferred)

## What you can do

- If a development or ad hoc signed iOS, iPadOS or tvOS app does not launch behind a firewall, allow https://ppq.apple.com. **Risk:** Opens one more outbound Apple host; no help if Apple's server rejects the profile. ([developer.apple.com](https://developer.apple.com/help/account/manage-provisioning-profiles/provisioning-profile-updates/), documented)
- For short offline work on iOS, iPadOS or tvOS apps, teams created after June 6, 2021 can create an offline provisioning profile in Certificates, Identifiers & Profiles. **Risk:** Valid for only 7 days; then you need a new profile and must sign the app again. ([developer.apple.com](https://developer.apple.com/help/account/manage-provisioning-profiles/provisioning-profile-updates/), documented)

## Is online-auth-agent a virus?

The genuine online-auth-agent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.online-auth-agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/online-auth-agent`.

## Can I disable online-auth-agent?

- Probably the online profile check, without which Apple says development or ad hoc signed iOS, iPadOS or tvOS apps from teams created after June 6, 2021 may not launch. Mac effect unknown. ([developer.apple.com](https://developer.apple.com/help/account/manage-provisioning-profiles/provisioning-profile-updates/), inferred)

## What does online-auth-agent do?

On macOS 27.3 it is a root launchd daemon with one Mach service, com.apple.online-auth-agent.xpc, and entitlements to write provisioning profile data, set trust, and set a denylist for AMFI, which enforces code signing. A developer who studied iPhone logs says it sends the device, profile, app and team IDs, and the answer can authorize the app or reject the profile; how often a Mac uses it is not documented.

**Starts.** On demand.

**Connected with.** Apps signed with a development, ad hoc or enterprise provisioning profile, Developer and enterprise app trust checks.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 24, among them private user data (1), protected system storage (1), security controls (2), credentials and keys (3), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.online-auth-agent.xpc`.
- **Network:** Reported to contact ppq.apple.com. Apple lists that host on TCP port 443 for "Enterprise App validation" on macOS, iOS, iPadOS, tvOS and visionOS, without naming this process.

<details><summary>All 24 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.MobileIdentityService`

**Security controls**

- `com.apple.private.amfi.can-set-denylist`
- `com.apple.private.amfi.garbage-collect-profiles`

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemService`

**Other**

- `application-identifier`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.mis.online_auth_agent`
- `com.apple.private.mis.profiles.write`
- `com.apple.private.mis.trust.set`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.pvappidentity.spi`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.mach-lookup.global-name`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.online-auth-agent.xpc` (daemon): `/System/Library/LaunchDaemons/com.apple.online-authd.xpc.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [0xe8008024 / 0xe8008018: not certificate revocation, and enforced locally on the device](https://github.com/nab138/iloader/issues/653) (GitHub, 2026-09-04): iPhone logs show the server's reply and the rejected profile. Users discuss where the device keeps the rejection.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about online-auth-agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=online-auth-agent%3A%20&process=online-auth-agent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22online-auth-agent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
