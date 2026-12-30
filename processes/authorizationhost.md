---
name: "authorizationhost"
summary: "Performs the privileged tasks macOS Authorization Services needs when checking whether a login, unlock or administrator request is allowed."
summary_basis: documented
path: "/System/Library/Frameworks/Security.framework/Versions/A/MachServices/authorizationhost.bundle/Contents/MacOS/authorizationhost"
kind: daemon
launchd_labels: ["com.apple.security.authhost"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# authorizationhost

Performs the privileged tasks macOS Authorization Services needs when checking whether a login, unlock or administrator request is allowed.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/authorizationhost)

## Why it gets busy

- Unlocking the screen. A user's log shows it starting and running the built-in reset-password and authenticate steps. ([github.com](https://github.com/OpenSC/OpenSC/issues/2347), reported)
- A policy lists a mechanism marked privileged, so the authorization engine loads that plug-in in the root host. ([developer.apple.com](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md), documented)

## Is authorizationhost a virus?

The genuine authorizationhost is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.authorizationhost"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/Versions/A/MachServices/authorizationhost.bundle/Contents/MacOS/authorizationhost`.

## Can I disable authorizationhost?

- Login, unlock and administrator approvals that depend on a privileged mechanism would probably fail or stall, because all mechanisms in a policy must approve. ([developer.apple.com](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md), inferred)

## What does authorizationhost do?

It runs from the launchd job com.apple.security.authhost, and its path, job and man page suggest it is the root one of Apple's two plug-in hosts; the other can talk to the user. Its entitlements also cover smart cards, FileVault, Platform SSO and reading the bootstrap token, so it probably takes part in those sign-in methods.

**Starts.** On demand.

**Connected with.** Login window, Lock screen and screen saver unlock, Administrator password prompts, Authorization plug-ins from login and identity tools.

**History.** In July 2020 a plug-in developer reported that authorizationhost uses an XPC helper since macOS 10.15; an Apple engineer replied that it runs all third-party authorization plug-in code.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`.
- **Entitlements:** 21, among them private user data (1), protected system storage (1), security controls (1), credentials and keys (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.authhost`.

<details><summary>All 21 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.rootless.storage.ExtensibleSSO`

**Security controls**

- `com.apple.private.amfi.version-restriction`

**Credentials and keys**

- `com.apple.keystore.console`
- `com.apple.keystore.device`
- `com.apple.keystore.device.verify`
- `com.apple.keystore.domain.select`
- `com.apple.keystore.filevault`
- `com.apple.private.LocalAuthentication.ExtractCredential`
- `com.apple.private.LocalAuthentication.SaveExtractableCredential`
- `com.apple.private.LocalAuthentication.User`
- `com.apple.private.applecredentialmanager.allow`

**Other**

- `com.apple.ahp`
- `com.apple.authkit.client.private`
- `com.apple.authorization.extract-password`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.configurationprofiles.bootstraptoken.readonly`
- `com.apple.private.opendirectoryd.registerexternalauth`
- `com.apple.private.platformsso.agent`
- `com.apple.private.security.clear-library-validation`
- `com.apple.security.smartcard`

</details>

## Files

- `/Library/Security/SecurityAgentPlugins`: Shared system folder for third-party authorization plug-ins, not private data of this process. ([source](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md))

## launchd jobs

- `com.apple.security.authhost` (daemon): `/System/Library/LaunchDaemons/com.apple.security.authhost.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Keychain item ACL issue for authorizationhost](https://developer.apple.com/forums/thread/653609) (Apple Developer Forums, 2020-07): An Apple engineer explains the third-party plug-in helper and why sharing keychain items with it is hard.
2. [Extending authorization services with plug-ins](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md) (Apple Developer): Apple explains the two plug-in hosts, privileged mechanisms and authorization decisions.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about authorizationhost](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=authorizationhost%3A%20&process=authorizationhost) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22authorizationhost%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
