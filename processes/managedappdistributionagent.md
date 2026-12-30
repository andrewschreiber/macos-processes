---
name: "managedappdistributionagent"
summary: "Helps macOS install apps that a company or school assigns to a Mac through its device management service."
summary_basis: documented
path: "/System/Library/Frameworks/ManagedAppDistribution.framework/Support/managedappdistributionagent"
kind: agent
launchd_labels: ["com.apple.managedappdistributionagent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# managedappdistributionagent

Helps macOS install apps that a company or school assigns to a Mac through its device management service.

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/managedappdistributionagent)

## Why it gets busy

- Probably when a management service applies a configuration with a required app, which Apple says the Mac installs immediately. ([developer.apple.com](https://developer.apple.com/documentation/devicemanagement/installing-managing-updating-and-removing-apps.md), inferred)
- Probably when a user installs an optional managed app from a management app. ([developer.apple.com](https://developer.apple.com/documentation/devicemanagement/installing-managing-updating-and-removing-apps.md), inferred)
- Probably during managed app update checks, which Apple says typically run every 24 hours when automatic updates apply. ([developer.apple.com](https://developer.apple.com/documentation/devicemanagement/installing-managing-updating-and-removing-apps.md), inferred)

## What you can do

- If managed apps fail to install on macOS 27, run the log check in Apple's TLS article on a Mac with macOS 26.4 or later, but earlier than 27. Non-compliant servers need TLS 1.2 or later, ATS-compliant ciphers and valid certificates. **Risk:** Needs a logging profile and a restart. A sysdiagnose archive can hold private data. Changing a server's TLS settings can cut off old clients. ([support.apple.com](https://support.apple.com/en-us/126655), documented)
- If an app download fails behind a company proxy, exempt Apple's listed hosts from HTTPS inspection, since Apple says its services fail any intercepted connection. **Risk:** Your proxy can no longer inspect that traffic. Needs a network admin. ([support.apple.com](https://support.apple.com/en-us/101555), documented)

## Is managedappdistributionagent a virus?

The genuine managedappdistributionagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.managedappdistributionagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ManagedAppDistribution.framework/Support/managedappdistributionagent`.

## Can I disable managedappdistributionagent?

- Probably the installation of apps that an organization assigns, since the man page ties the process to that task. ([manp.gs](https://manp.gs/mac/8/managedappdistributionagent), inferred)

## What does managedappdistributionagent do?

This launchd agent runs as the logged-in user, ships inside Apple's ManagedAppDistribution framework and, per its man page, should not be invoked manually. Its entitlements cover app installation, package receipts, uninstalling and App Store services.

**Starts.** On demand.

**Connected with.** Apps assigned by a company or school, Device management (MDM) enrollment, Declarative app management, Self-service apps that offer optional managed apps.

**History.** The man page is dated September 11, 2023. In December 2023, users reported repeated "quit unexpectedly" alerts in the macOS 14.2 beta 4 and first release candidate; reports on whether the second fixed it are mixed. Declarative app management came to the Mac in macOS 26, and Apple lists the public ManagedAppDistribution framework for macOS 26.4 or later.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.31 s in the first hour after startup |
| Wakeups, idle desktop | 58 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 73, among them protected system storage (1), security controls (1), credentials and keys (4), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.managedappdistributionagent.xpc`, `com.apple.managedappdistributionagent.xpc.legacy`.
- **Network:** Apple publishes no host list for this process, but names it and managedappdistributiond in a log filter that finds servers with outdated TLS during app installation and device management. It probably contacts the App Store or a manifest URL set by the organization, since managed apps can come from either.

<details><summary>All 73 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.installcoordinationd`

**Security controls**

- `com.apple.private.security.bootpolicy.readonly`

**Credentials and keys**

- `com.apple.keystore.absinthe`
- `com.apple.keystore.sik.access`
- `com.apple.private.LocalAuthentication.CallerName`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.networkd.set_source_application`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `adi-client`
- `application-identifier`
- `com.apple.authkit.authorization-bundle-identifier-proxy`
- `com.apple.authkit.client.internal`
- `com.apple.backgroundassets.appstore`
- `com.apple.devicemanagementclient.managedappsd.appconfig`
- `com.apple.dock.appstore`
- `com.apple.lsapplicationproxy.deviceidentifierforvendor`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.info`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.CacheDelete`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.InstallCoordination.ignoreAppProtection`
- `com.apple.private.InstallCoordination.ignoreRemovability`
- `com.apple.private.InstallCoordination.ignoreRestrictions`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.OAHSoftwareUpdate`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.adid`
- `com.apple.private.applemediaservices`
- `com.apple.private.appstored`
- `com.apple.private.coreservices.canUseDeviceEncryptionService`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.domain-extension`
- `com.apple.private.fpsd.client`
- `com.apple.private.launchservices.cansetapplicationstrusted`
- `com.apple.private.managedclient.managedapps`
- `com.apple.private.managedclient.managedapps.install`
- `com.apple.private.mas-receipt-installer`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.nsurlsession-allow-override-connection-pool`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.nsurlsession.set-task-priority`
- `com.apple.private.packagekit.generate-uninstall-manifest`
- `com.apple.private.remotemanagement.subscriber`
- `com.apple.private.security.app-install`
- `com.apple.private.security.protected-system-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.private.storagekitd.info`
- `com.apple.private.store.privileged.task`
- `com.apple.private.system_installd.connection`
- `com.apple.private.uninstalld.client`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.hardened-process.checked-allocations.enforce-checked-pointer-arithmetic-overflow`
- `com.apple.security.hardened-process.dyld-ro`
- `com.apple.security.hardened-process.enhanced-security-version-string`
- `com.apple.security.hardened-process.hardened-heap`
- `com.apple.security.hardened-process.platform-restrictions`
- `com.apple.security.system-groups`
- `com.apple.spaceattribution.private`
- `com.apple.usermanagerd.persona.fetch`
- `fairplay-client`

</details>

## Management profile keys

- `com.apple.configuration.app.managed`: Installs and manages an app on macOS 26 or later. InstallBehavior sets how and when it installs, and UpdateBehavior how it updates. ([source](https://developer.apple.com/documentation/devicemanagement/appmanaged.md))
- `com.apple.configuration.package`: Installs a package on a supervised Mac with macOS 26 or later. Apple does not say which process does this. ([source](https://developer.apple.com/documentation/devicemanagement/package.md))

## launchd jobs

- `com.apple.managedappdistributionagent` (agent): `/System/Library/LaunchAgents/com.apple.managedappdistributionagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about managedappdistributionagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedappdistributionagent%3A%20&process=managedappdistributionagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedappdistributionagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
