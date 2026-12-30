---
name: "AuthenticationServicesAgent"
summary: "Retrieves credentials, such as passwords and passkeys, when an app or browser requests sign-in through Apple's AuthenticationServices API."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/AuthenticationServicesAgent"
kind: agent
launchd_labels: ["com.apple.AuthenticationServicesCore.AuthenticationServicesAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AuthenticationServicesAgent

Retrieves credentials, such as passwords and passkeys, when an app or browser requests sign-in through Apple's AuthenticationServices API.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Passkey sign-in in apps and browsers, Password AutoFill, Verification codes, Passwords app, Safari |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AuthenticationServicesAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthenticationServicesAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthenticationServicesAgent%3A%20&process=AuthenticationServicesAgent) |

## What it does

This launch agent runs as the logged-in user, and its man page says it has no configuration options and should not be run manually. Its launchd job also registers services named for AutoFill, verification codes, credential updates, credential exchange, credential sharing groups and FileVault recovery keys.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AuthenticationServicesCore.AuthenticationServicesAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/AuthenticationServicesAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.56 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that use the AuthenticationServices API would not get sign-in credentials. (inferred)
- When a request is stuck, later passkey requests from the same third-party browser fail and no passkey sheet appears. ([reported](https://github.com/ZigaoWang/zigzag/issues/348))

**Supported way to turn it off.** System Settings \> General \> AutoFill & Passwords \> AutoFill Passwords and Passkeys turns off AutoFill. No source says that it stops the agent.

## Why it gets busy

- In 2024 a user saw the Safari Technology Preview 201 copy (AuthenticationServicesAgent-STP) on macOS 14.6.1 use 120% CPU or more after a Bitwarden extension call, until force quit. ([reported](https://github.com/bitwarden/clients/issues/10651))

## What you can do

- If the passkey sheet never appears in Zigzag, update the browser. The maintainer says 0.9.3 beta 3 fixes the stuck agent, and the reporter confirmed it. **Risk:** Confirmed for Zigzag only; other browsers may need their own fix. ([reported](https://github.com/ZigaoWang/zigzag/issues/344))
- To clear a stuck passkey request, log out and back in, or end AuthenticationServicesAgent. Restarting only the browser did not help in the Ardia report. **Risk:** Logging out closes your apps. Ending the agent probably cancels any sign-in or AutoFill in progress. The problem can return on the next page offering passkey autofill. ([reported](https://github.com/ardia-browser/ardia/issues/7026))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 42, among them private user data (3), protected system storage (1), credentials and keys (4), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.AuthenticationServices.AuthenticationServicesAgent.AutomaticSecurityUpgrade`, `com.apple.AuthenticationServices.AuthenticationServicesAgent.CredentialUpdate`, `com.apple.AuthenticationServices.AuthenticationServicesAgent.FileVaultRecoveryKeys`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.keychain.inet_expansion_fields`, `com.apple.private.keychain.kcsharing.client`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.BTServer.rawBytesAdvertise`, `com.apple.CommCenter.fine-grained`, `com.apple.CompanionLink`, `com.apple.appattest.spi`, `com.apple.authentication-services.access-credential-identities`, `com.apple.authkit.client.internal`, `com.apple.authkit.siwa-list`, `com.apple.bluetooth.system`, `com.apple.developer.usernotifications.time-sensitive`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.spi`, `com.apple.private.AuthenticationServicesAgent`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.RemoteServiceDiscovery.allow-sandbox`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.accounts.allaccounts`, `com.apple.private.associated-domains`, `com.apple.private.biome.read-write`, `com.apple.private.email`, `com.apple.private.familycircle`, `com.apple.private.imcore.imagent`, `com.apple.private.octagon`, `com.apple.private.personas.no.inherit`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.privatecloudcompute.bundleIdentifierOverride`, `com.apple.privatecloudcompute.knownRateLimits`, `com.apple.security.attestation.access`, `com.apple.security.device.usb`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.smartcard`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Management profile keys

- `allowPasswordAutoFill`: Restrictions payload (com.apple.applicationaccess), macOS 10.14 and later. If false, the system stops prompting to use saved passwords in Safari or apps. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AuthenticationServicesCore.AuthenticationServicesAgent` (agent): `/System/Library/LaunchAgents/com.apple.AuthenticationServicesCore.AuthenticationServicesAgent.plist`

## Security history

- [CVE-2025-30430](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: Password autofill may fill in passwords after failing authentication. Apple names the component Authentication Services, not this process.
- [CVE-2025-24180](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: A malicious website may be able to claim WebAuthn credentials from another website that shares a registrable suffix. Apple names the component Authentication Services, not this process.
- [CVE-2025-24245](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: A malicious app may be able to access a user's saved passwords. Apple names the component Authentication Services, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Passkeys: a WebKit page asking for passkey autofill blocks every later passkey request, even after Ardia restarts](https://github.com/ardia-browser/ardia/issues/7026) (GitHub (ardia-browser/ardia), 2026-12-06): Agent log lines from macOS 27.2.1. Explains the one-request limit for apps without Apple's web browser entitlement.
2. [Passkeys stop working on every site after a sign-in page offers one in its username field](https://github.com/ZigaoWang/zigzag/issues/348) (GitHub (ZigaoWang/zigzag), 2026-11-18): Traces the stuck request to WebKit code and gives a log command to check for it.
3. [bug: Passkeys and Touch ID fail in both Chromium and WebKit on Crest 0.12.0](https://github.com/crest-browser/Crest/issues/1816) (GitHub (crest-browser/Crest), 2026-12-11): Similar errors in another browser on macOS 27.2.1. A reboot helped the reporter.
4. [Passkeys don't work with Strongbox](https://github.com/ZigaoWang/zigzag/issues/344) (GitHub (ZigaoWang/zigzag), 2026-11-18): A user on macOS 27.0 with no passkey sheet confirms that the browser update fixed it.
5. [Safari extension triggers high CPU authentication service in Safari Technology Preview 201 (Safari 18.0)](https://github.com/bitwarden/clients/issues/10651) (GitHub (bitwarden/clients), 2024-08-21): Steps and versions for the Technology Preview high CPU report, closed without a fix.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss AuthenticationServicesAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AuthenticationServicesAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthenticationServicesAgent%3A%20&process=AuthenticationServicesAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthenticationServicesAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/authenticationservicesagent.md)
