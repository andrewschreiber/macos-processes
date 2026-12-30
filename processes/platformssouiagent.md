---
name: "PlatformSSOUIAgent"
summary: "Shows dialogs and collects credentials for Platform SSO, which signs people in to a Mac with their organization's account."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PlatformSSO.framework/Support/PlatformSSOUIAgent.app/Contents/MacOS/PlatformSSOUIAgent"
kind: agent
launchd_labels: ["com.apple.PlatformSSOUIAgent"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PlatformSSOUIAgent

Shows dialogs and collects credentials for Platform SSO, which signs people in to a Mac with their organization's account.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Platform SSO (Platform Single Sign-on), Login window and Lock Screen on managed Macs, FileVault unlock with an organization account, System Settings \> Users & Groups |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about PlatformSSOUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PlatformSSOUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PlatformSSOUIAgent%3A%20&process=PlatformSSOUIAgent) |

## What it does

Its man page describes a normal mode for a logged-in user's session and a login mode for FileVault unlock, macOS installation and migration, set by the boot mode or the -l flag. Apple says not to run the command directly.

**History.** Platform SSO requires macOS 13 or later. Apple says macOS 27.2 uses its own login experience at FileVault unlock, the Lock Screen and the login window when web-based authentication or Touch ID is configured. No source found says when this agent first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PlatformSSO.PlatformSSOUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PlatformSSO.framework/Support/PlatformSSOUIAgent.app/Contents/MacOS/PlatformSSOUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Platform SSO prompts may not appear. An admin on macOS 27.0 reported no password-change window after a forced password expiry, a locked-out user, and zero runs of this agent in that session; the cause is not confirmed. ([reported](https://developer.apple.com/forums/thread/847116))
- In a QEMU setup running build 26C62, the login window stuck at the start-up text when set to "Name and password". The project had not translated this arm64-only agent, so SecurityAgent waited for its AuthenticationHintsProvider service. ([reported](https://github.com/summythq/anathema/pull/549))

## Why it gets busy

- Locking the screen on a Mac with Platform SSO: one user's logs on macOS 27.0.1 show a new process at every lock. ([reported](https://github.com/immurok/app-macos/issues/13))
- Web-based sign-in: macOS shows a web view at FileVault unlock, the Lock Screen and the login window, and can scan a QR code with the camera. This agent probably handles part of that, given its camera, network and WebKit entitlements. ([inferred](https://support.apple.com/guide/deployment/platform-sso-for-mac-dep7bbb05313/web))

**Normal or not?** On a Mac with Platform SSO, one user's logs from macOS 27.0.1 show it starting at each screen lock as the frontmost app; Apple has not stated this.

## What you can do

- In System Settings \> Users & Groups, select the user to check the Platform SSO registration status. If necessary, repair the registration and force a refresh of the authentication token there. **Risk:** Apple's guide names none. ([documented](https://support.apple.com/guide/deployment/platform-sso-for-mac-dep7bbb05313/web))
- If Platform SSO devices unexpectedly ask to register again on macOS 26, update to macOS 26.6 or later, where Apple lists this as resolved. **Risk:** macOS update; test with your identity provider's extension before a wide rollout. ([documented](https://support.apple.com/en-us/124963))

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera.
- **Entitlements:** 27, among them private user data (1), protected system storage (1), credentials and keys (8), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.PlatformSSO.AuthenticationHintsProvider`, `com.apple.PlatformSSO.uiagent.service-xpc`.
- **Network:** It has the entitlement for outgoing connections, but which ones it makes is not documented. Apple says Platform SSO must reach the organization's identity provider, for some features even before FileVault unlock.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.ExtensibleSSO`

**Credentials and keys:** `com.apple.keystore.device`, `com.apple.keystore.device.smart-card`, `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.ExtractCredential`, `com.apple.private.LocalAuthentication.SaveExtractableCredential`, `com.apple.private.ctk.configuration-allowed-for-bundles`, `com.apple.private.securityd.keychain-master-key-extraction`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.camera.iokit-user-access`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.ahp`, `com.apple.application-identifier`, `com.apple.authentication-services.allow-authentication-request-any-rpid`, `com.apple.private.CoreAuthentication.BackgroundUI`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.SkyLight.loginwindow`, `com.apple.private.SoftwareUpdate.Client`, `com.apple.private.authentication-services.internal-authorization-requests`, `com.apple.private.avatar.store`, `com.apple.private.platformsso.agent`, `com.apple.private.skylight.unconditional-activation`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.runningboard.assertions.webkit`, `com.apple.security.device.camera`, `com.apple.security.smartcard`

</details>

## Management profile keys

- `PlatformSSO (payload type com.apple.extensiblesso)`: Configures Platform SSO on macOS 14 and later; the payload's Type must be Redirect. ([source](https://developer.apple.com/documentation/devicemanagement/extensiblesinglesignon/platformsso-data.dictionary.md))

## launchd jobs

- `com.apple.PlatformSSOUIAgent` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.PlatformSSOUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [translate PlatformSSOUIAgent: the login window comes with "Name and password"](https://github.com/summythq/anathema/pull/549) (GitHub, 2026-12-24): For VM builders: explains a login window hang on build 26C62 when this agent cannot run.
2. [macOS 27.0.1: Fingerprint recognised but screen unlock fails with Platform SSO](https://github.com/immurok/app-macos/issues/13) (GitHub, 2026-11-22): Logs show how the agent's Lock Screen window affects a third-party unlock app. The cause is still a hypothesis.
3. [macOS 27 gives no password-change UI on forced password expiry — permanent lockout](https://developer.apple.com/forums/thread/847116) (Apple Developer Forums, 2026-09): Detailed lockout report with Microsoft Entra ID, including what the admin ruled out; no replies when checked.
4. [Platform Single Sign-on for Mac](https://support.apple.com/guide/deployment/platform-sso-for-mac-dep7bbb05313/web) (Apple Support): Apple's full guide to sign-in methods, registration, network needs and version requirements; it does not name the agent.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss PlatformSSOUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about PlatformSSOUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PlatformSSOUIAgent%3A%20&process=PlatformSSOUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PlatformSSOUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/platformssouiagent.md)
