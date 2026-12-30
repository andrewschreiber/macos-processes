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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Login window, Lock screen and screen saver unlock, Administrator password prompts, Authorization plug-ins from login and identity tools |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about authorizationhost](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22authorizationhost%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=authorizationhost%3A%20&process=authorizationhost) |

## What it does

It runs from the launchd job com.apple.security.authhost, and its path, job and man page suggest it is the root one of Apple's two plug-in hosts; the other can talk to the user. Its entitlements also cover smart cards, FileVault, Platform SSO and reading the bootstrap token, so it probably takes part in those sign-in methods.

**History.** In July 2020 a plug-in developer reported that authorizationhost uses an XPC helper since macOS 10.15; an Apple engineer replied that it runs all third-party authorization plug-in code.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.authorizationhost"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/Versions/A/MachServices/authorizationhost.bundle/Contents/MacOS/authorizationhost`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Login, unlock and administrator approvals that depend on a privileged mechanism would probably fail or stall, because all mechanisms in a policy must approve. ([inferred](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md))

## Why it gets busy

- Unlocking the screen. A user's log shows it starting and running the built-in reset-password and authenticate steps. ([reported](https://github.com/OpenSC/OpenSC/issues/2347))
- A policy lists a mechanism marked privileged, so the authorization engine loads that plug-in in the root host. ([documented](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`.
- **Entitlements:** 21, among them private user data (1), protected system storage (1), security controls (1), credentials and keys (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.authhost`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.ExtensibleSSO`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `com.apple.keystore.console`, `com.apple.keystore.device`, `com.apple.keystore.device.verify`, `com.apple.keystore.domain.select`, `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.ExtractCredential`, `com.apple.private.LocalAuthentication.SaveExtractableCredential`, `com.apple.private.LocalAuthentication.User`, `com.apple.private.applecredentialmanager.allow`

**Other:** `com.apple.ahp`, `com.apple.authkit.client.private`, `com.apple.authorization.extract-password`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.configurationprofiles.bootstraptoken.readonly`, `com.apple.private.opendirectoryd.registerexternalauth`, `com.apple.private.platformsso.agent`, `com.apple.private.security.clear-library-validation`, `com.apple.security.smartcard`

</details>

## Files

- `/Library/Security/SecurityAgentPlugins`: Shared system folder for third-party authorization plug-ins, not private data of this process. ([source](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md))

## launchd jobs

- `com.apple.security.authhost` (daemon): `/System/Library/LaunchDaemons/com.apple.security.authhost.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Keychain item ACL issue for authorizationhost](https://developer.apple.com/forums/thread/653609) (Apple Developer Forums, 2020-07): An Apple engineer explains the third-party plug-in helper and why sharing keychain items with it is hard.
2. [Extending authorization services with plug-ins](https://developer.apple.com/documentation/security/extending-authorization-services-with-plug-ins.md) (Apple Developer): Apple explains the two plug-in hosts, privileged mechanisms and authorization decisions.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss authorizationhost

Seen it use too much CPU, or know what is missing here? [Open an issue about authorizationhost](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=authorizationhost%3A%20&process=authorizationhost) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22authorizationhost%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/authorizationhost.md)
