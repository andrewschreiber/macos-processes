---
name: "AppSSODaemon"
summary: "Daemon for Platform SSO, which ties Mac login to an organization's identity provider; Microsoft says it updates the device configuration."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/AppSSO.framework/Support/AppSSODaemon"
kind: daemon
launchd_labels: ["com.apple.AppSSODaemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppSSODaemon

Daemon for Platform SSO, which ties Mac login to an organization's identity provider; Microsoft says it updates the device configuration.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Platform SSO (Platform Single Sign-on), System Settings \> Users & Groups, Login window, Lock Screen and FileVault unlock on managed Macs, Extensible Single Sign-on configuration profiles, Identity provider apps such as Microsoft Company Portal |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AppSSODaemon](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppSSODaemon%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppSSODaemon%3A%20&process=AppSSODaemon) |

## What it does

It runs as root from the launchd job com.apple.AppSSODaemon and offers the Mach services com.apple.PlatformSSO.daemon-xpc and com.apple.AppSSO.ddm-configuration-xpc, whose name suggests that it also handles declarative device management configuration. Its entitlements cover FileVault, secure tokens, bootstrap tokens, smart cards and Open Directory, so it probably does the privileged part of Platform SSO.

**History.** Platform SSO needs macOS 13 or later. On macOS 15, simultaneous updates by AppSSOAgent and AppSSODaemon could corrupt the device configuration. Microsoft says Apple confirmed a fix in macOS 15.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppSSODaemon"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppSSO.framework/Support/AppSSODaemon`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 4.5 to 4.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Platform SSO registration, password sync with the identity provider, and login policies would probably fail. (inferred)
- The login window may hang. On a custom-booted macOS 27 system without kern.bootuuid, one developer saw this daemon fail at launch and SecurityAgent block while it built the login panel. ([reported](https://github.com/summythq/anathema/pull/57))

## Why it gets busy

**Normal or not?** On a managed Mac, repeated, unexpected registration prompts are a sign of trouble. With the macOS 15 fault, sysdiagnose logs contain "Error deserializing device config." To see the current state, run app-sso platform -s.

## What you can do

- For repeated registration prompts on macOS 15.0 to 15.2, update to macOS 15.3 or later. **Risk:** Needs a restart. If prompts persist on 15.3 or later, Microsoft says to send logs to Apple. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension))
- Repair the registration. Microsoft's macOS 14 steps are System Settings \> Users & Groups \> Network Account Server \> Edit \> Repair. **Risk:** The user must register the device again with working organization credentials. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension))
- For Microsoft Entra sign-in errors after wake or unlock on macOS 14 or later, admins can turn on Use Shared Device Keys in the Platform SSO profile. **Risk:** Triggers a new registration. On Macs bound to Active Directory, it can block first-time AD sign-in and mobile account creation. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension))
- To collect logs, run sudo log config --mode "level:debug,persist:debug" --subsystem "com.apple.AppSSO", reproduce the fault, then run sudo sysdiagnose. **Risk:** Debug logging stays on until you run sudo log config --reset --subsystem "com.apple.AppSSO". The archive can hold private data. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 36, among them private user data (1), protected system storage (2), credentials and keys (9), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AppSSO.ddm-configuration-xpc`, `com.apple.PlatformSSO.daemon-xpc`.
- **Network:** It has the network client entitlement, but no source found lists its connections. Apple says some features need the identity provider to be reachable before FileVault unlock, without a VPN, network relay or 802.1X.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.ExtensibleSSO`, `com.apple.rootless.volume.Preboot`

**Credentials and keys:** `com.apple.keystore.device.smart-card`, `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.ExtractCredential`, `com.apple.private.LocalAuthentication.SaveExtractableCredential`, `com.apple.private.LocalAuthentication.Storage.PSSO`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.applecredentialmanager.securestore.PSSO.allow`, `com.apple.private.ctk.configuration-allowed-for-bundles`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.ahp`, `com.apple.apfs.wvek`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.authorization.extract-password`, `com.apple.developer.applesignin`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.admin.writeconfig`, `com.apple.private.associated-domains`, `com.apple.private.authorization.modify.all`, `com.apple.private.configurationprofiles.bootstraptoken.readonly`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.opendirectoryd.BootstrapToken`, `com.apple.private.opendirectoryd.registerexternalauth`, `com.apple.private.opendirectoryd.securetoken`, `com.apple.private.platformsso.agent`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.storagekitd.statuschange`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.smartcard`

</details>

## Management profile keys

- `com.apple.extensiblesso: PlatformSSO`: Configures Platform SSO. Requires the payload Type to be Redirect. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.extensiblesso.yaml))
- `com.apple.extensiblesso: PlatformSSO > UseSharedDeviceKeys`: If true, all users share the same signing and encryption keys. Device channel only. The default is false. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.extensiblesso.yaml))
- `com.apple.extensiblesso: PlatformSSO > LoginPolicy`: Sets the login window policy, such as AttemptAuthentication or RequireAuthentication. Needs macOS 15 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.extensiblesso.yaml))

## launchd jobs

- `com.apple.AppSSODaemon` (daemon): `/System/Library/LaunchDaemons/com.apple.AppSSODaemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS Platform single sign-on known issues and troubleshooting](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension) (Microsoft Learn, 2026-12-08): Full error text, hosts to exempt from TLS inspection, and log collection steps.
2. [Platform SSO for macOS: A Deep Dive into Configuration & Troubleshooting](https://intuneirl.com/implementing-platform-sso-for-macos-a-deep-dive-into-configuration-troubleshooting/) (Intune - In Real Life, 2024-05-09): Daemon and agent log lines during Platform SSO, with Intune setup steps.
3. [Troubleshooting PSSO Issues](https://docs.omnissa.com/macOS-Device-Management-VSaaS/Troubleshooting) (Omnissa Docs): Platform SSO checks for Workspace ONE UEM admins, including profile and compliance logs.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- Its files on disk

## Discuss AppSSODaemon

Seen it use too much CPU, or know what is missing here? [Open an issue about AppSSODaemon](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppSSODaemon%3A%20&process=AppSSODaemon) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppSSODaemon%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appssodaemon.md)
