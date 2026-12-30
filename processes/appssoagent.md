---
name: "AppSSOAgent"
summary: "Runs single sign-on extensions for the logged-in user and registers Platform SSO, which links a Mac account to a work or school identity provider."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/AppSSO.framework/Support/AppSSOAgent.app/Contents/MacOS/AppSSOAgent"
kind: daemon and agent
launchd_labels: ["com.apple.AppSSOAgent","com.apple.AppSSOAgent.login"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppSSOAgent

Runs single sign-on extensions for the logged-in user and registers Platform SSO, which links a Mac account to a work or school identity provider.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, \_securityagent |
| Starts | On demand |
| Connected with | Platform SSO, Extensible SSO extensions, Microsoft Company Portal SSO extension, System Settings \> Users & Groups \> Network Account Server |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AppSSOAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppSSOAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppSSOAgent%3A%20&process=AppSSOAgent) |

## What it does

It runs as a per-user agent, and a second launchd job, com.apple.AppSSOAgent.login, runs it as \_securityagent with a Platform SSO login service. Microsoft says it and a companion process, AppSSODaemon, both update the Platform SSO device configuration.

**History.** Apple lists Extensible SSO for macOS 10.15 and later, Platform SSO for macOS 13 and later; its status in System Settings needs macOS 14. No source found says when AppSSOAgent first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppSSOAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppSSO.framework/Support/AppSSOAgent.app/Contents/MacOS/AppSSOAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps and websites that rely on an SSO extension would probably lose single sign-on. (inferred)
- Platform SSO registration, notifications and repair would probably stop working. (inferred)

## Why it gets busy

- An app or website sign-in is handed to an SSO extension, as logs show. ([reported](https://intuneirl.com/implementing-platform-sso-for-macos-a-deep-dive-into-configuration-troubleshooting/))
- Platform SSO registration is incomplete; a developer saw repeated registration cycles and duplicate notifications. ([reported](https://developer.apple.com/forums/tags/ssoextensions))

**Normal or not?** With Platform SSO, run app-sso platform -s in Terminal to see the current state. On macOS 15.0 to 15.2, repeated registration prompts with the log error \\"Error deserializing device config\\" point to a known bug.

## What you can do

- For unexpected registration prompts on macOS 15, update to 15.3 or later, where Microsoft says Apple confirmed the fix. **Risk:** The prompts may continue; Microsoft then says to contact Apple support and share the logs. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension))
- On macOS 14, repair the device registration: in System Settings \> Users & Groups, click Edit next to Network Account Server, then Repair. **Risk:** Requires registering again, with working organization credentials and a connection to the identity provider. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension))
- On macOS 27, admins should keep only one SSO extension payload per extension in scope, then repair the registration. Jamf says duplicates stop Platform SSO from working. **Risk:** Removing the wrong profile can remove the working SSO configuration. ([reported](https://concepts.jamf.com/en/guides/device-trust-identity-and-deployment/platform-single-sign-on/troubleshooting/))
- After exempting the sign-in domains from TLS inspection, Microsoft's steps clear the cache: pkill -9 swcd, sudo swcutil reset, pkill -9 AppSSOAgent. Then test SSO again. **Risk:** May interrupt a sign-in or token refresh; Microsoft notes the reset does not always work. ([reported](https://github.com/MicrosoftDocs/entra-docs/blob/main/docs/identity/devices/troubleshoot-mac-sso-extension-plugin.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera.
- **Entitlements:** 39, among them private user data (1), protected system storage (1), credentials and keys (14), kernel and hardware (2), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.AppSSO.ddm-configuration-xpc`, `com.apple.AppSSO.service-xpc`, `com.apple.PlatformSSO.service-login-manager-xpc`.
- **Network:** It has the network client entitlement. Platform SSO contacts the organization's identity provider for registration and sign-in, but sources do not say which connections come from this process.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.ExtensibleSSO`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.device.smart-card`, `com.apple.private.LocalAuthentication.CallerAuditToken`, `com.apple.private.LocalAuthentication.CallerName`, `com.apple.private.LocalAuthentication.ContextData.ExtendedMaxAge`, `com.apple.private.LocalAuthentication.ExtractCredential`, `com.apple.private.LocalAuthentication.SaveExtractableCredential`, `com.apple.private.LocalAuthentication.Storage`, `com.apple.private.LocalAuthentication.Storage.PSSO`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.ctk.configuration-allowed-for-bundles`, `com.apple.private.securityd.keychain-master-key-extraction`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.camera.iokit-user-access`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.ahp`, `com.apple.application-identifier`, `com.apple.authentication-services.allow-authentication-request-any-rpid`, `com.apple.authkit.client.private`, `com.apple.authorization.extract-password`, `com.apple.devicecheck.private.device`, `com.apple.mkb.usersession.info`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.admin.writeconfig`, `com.apple.private.associated-domains`, `com.apple.private.authentication-services.internal-authorization-requests`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.platformsso.agent`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.application-groups`, `com.apple.security.device.camera`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.smartcard`

</details>

## Management profile keys

- `com.apple.extensiblesso (ExtensibleSingleSignOn)`: Configures an SSO app extension; on macOS it requires user-approved MDM. ([source](https://developer.apple.com/documentation/devicemanagement/extensiblesinglesignon.md))
- `PlatformSSO`: Configures Platform SSO within the com.apple.extensiblesso payload; requires Type set to Redirect. ([source](https://developer.apple.com/documentation/devicemanagement/extensiblesinglesignon/platformsso-data.dictionary.md))

## launchd jobs

- `com.apple.AppSSOAgent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.AppSSOAgent.plist`
- `com.apple.AppSSOAgent.login` (daemon): `/System/Library/LaunchDaemons/com.apple.AppSSOAgent.login.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS Platform single sign-on known issues and troubleshooting](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension) (Microsoft Learn, 2026-12-08): Gives the full macOS 15 log error, domains to exempt from TLS inspection, and log capture steps.
2. [Platform SSO for macOS: A Deep Dive into Configuration & Troubleshooting](https://intuneirl.com/implementing-platform-sso-for-macos-a-deep-dive-into-configuration-troubleshooting/) (Intune - In Real Life, 2024-10-06): Shows real AppSSOAgent log lines for registration, extension loading and authorization to compare with your own.
3. [Empty initiatorOrigin in Redirect SSO extension authorization options on macOS 27](https://developer.apple.com/forums/thread/857146) (Apple Developer Forums, 2026-11): Shows a macOS 27 authorization log; Apple staff pointed a duplicate thread here.
4. [Platform SSO duplicate registration notifications after cancelled user registration during Setup Assistant / after login](https://developer.apple.com/forums/thread/827496) (Apple Developer Forums, 2026-05): A developer asks whether the agent's repeated registration cycles are expected.
5. [Troubleshooting the Microsoft Enterprise SSO Extension plugin on Apple devices](https://github.com/MicrosoftDocs/entra-docs/blob/main/docs/identity/devices/troubleshoot-mac-sso-extension-plugin.md) (GitHub (MicrosoftDocs), 2026-02-23): Covers network checks and TLS inspection problems that stop the SSO extension.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss AppSSOAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AppSSOAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppSSOAgent%3A%20&process=AppSSOAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppSSOAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appssoagent.md)
