---
name: "managedappdistributiond"
summary: "Installs managed apps, which an employer or school assigns to a Mac through device management."
summary_basis: documented
path: "/System/Library/Frameworks/ManagedAppDistribution.framework/Support/managedappdistributiond"
kind: daemon
launchd_labels: ["com.apple.managedappdistributiond"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# managedappdistributiond

Installs managed apps, which an employer or school assigns to a Mac through device management.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apps assigned by an employer or school, Device management (MDM) enrollment, Declarative app management, Self-service apps from a device management service |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about managedappdistributiond](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedappdistributiond%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedappdistributiond%3A%20&process=managedappdistributiond) |

## What it does

This root system daemon belongs to Apple's ManagedAppDistribution framework, and its man page says not to invoke it manually. Its entitlements and linked frameworks (package installs, uninstalls, managed app configuration, Apple media services) suggest that it also handles removal and App Store apps, but the man page does not say so.

**History.** The man page is dated September 11, 2023. Apple lists declarative app management for iOS 17.2 and later, and for macOS 26 and later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.managedappdistributiond"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ManagedAppDistribution.framework/Support/managedappdistributiond`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 57 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Installation of managed apps would probably fail or wait. (inferred)
- Removal of managed apps and packages may also be affected. The daemon has entitlements for the system uninstall service. (inferred)

## Why it gets busy

- Probably when a device management service assigns a required package, which the Mac installs without the user asking. ([inferred](https://developer.apple.com/documentation/devicemanagement/installing-packages.md))
- Probably when a user installs an optional managed app. ([inferred](https://support.apple.com/guide/deployment/dep575bfed86))
- Possibly during update checks, which Apple says typically run every 24 hours, without naming this process. ([inferred](https://support.apple.com/guide/deployment/dep575bfed86))

## What you can do

- For admins: if a declarative package does not install, read the package.list status item in the management service. A failed state includes a reasons key. **Risk:** None, read-only. ([documented](https://developer.apple.com/documentation/devicemanagement/installing-packages.md))
- For admins: if an install command fails for an app, check whether a declarative configuration also manages it. The configuration takes precedence and makes the command fail. **Risk:** Checking is harmless, but removing the app configuration can remove the app. ([documented](https://support.apple.com/guide/deployment/dep575bfed86))
- For admins: if a declarative package does not update, change bundle-version in the manifest and ServerToken in the configuration. Packages do not update automatically. **Risk:** Installs the new version on Macs that receive the configuration. ([documented](https://developer.apple.com/documentation/devicemanagement/installing-packages.md))
- For admins: check that the package is signed with a certificate that the Mac can verify, because only signed packages install. **Risk:** None for the check. A newly signed package needs testing and redistribution. ([documented](https://developer.apple.com/documentation/devicemanagement/installing-packages.md))

## What it can reach

- **Entitlements:** 32, among them credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.managedappdistributiond.xpc`, `com.apple.managedappdistributiond.xpc.agent`.
- **Network:** Apple does not document this daemon's connections. For declarative installs, the Mac downloads a manifest and package from the organization's URLs and checks the App Store or manifest for updates, probably with this daemon's help. It also links Apple's AssetCacheServices framework.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.absinthe`, `com.apple.keystore.sik.access`

**Other:** `adi-client`, `application-identifier`, `com.apple.devicemanagementclient.managedappsd.appconfig`, `com.apple.private.AuthorizationServices`, `com.apple.private.InstallCoordination.allowed`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canUseDeviceEncryptionService`, `com.apple.private.managedclient.managedapps`, `com.apple.private.managedclient.managedapps.install`, `com.apple.private.mobileinstall.allowedSPI`, `com.apple.private.packagekit.generate-uninstall-manifest`, `com.apple.private.remotemanagement.subscriber`, `com.apple.private.security.protected-system-container`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.store.privileged.task`, `com.apple.private.system_installd.connection`, `com.apple.private.uninstalld.client`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.security.application-groups`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.checked-allocations.enforce-checked-pointer-arithmetic-overflow`, `com.apple.security.hardened-process.dyld-ro`, `com.apple.security.hardened-process.enhanced-security-version-string`, `com.apple.security.hardened-process.hardened-heap`, `com.apple.security.hardened-process.platform-restrictions`, `com.apple.usermanagerd.persona.fetch`

</details>

## Management profile keys

- `com.apple.configuration.app.managed`: Declarative configuration, not a classic profile payload. Installs and manages an app on macOS 26 or later. Apple does not name this daemon on the page. ([source](https://developer.apple.com/documentation/devicemanagement/appmanaged.md))
- `com.apple.configuration.package`: Declarative configuration that installs a signed package on a supervised Mac with macOS 26 or later. Apple's page does not name this daemon. ([source](https://developer.apple.com/documentation/devicemanagement/package.md))

## launchd jobs

- `com.apple.managedappdistributiond` (daemon): `/System/Library/LaunchDaemons/com.apple.managedappdistributiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Installing packages](https://developer.apple.com/documentation/devicemanagement/installing-packages.md) (Apple Developer): How admins build, sign, update, remove and monitor declarative packages, without naming the daemon.
2. [Distribute managed apps to Apple devices](https://support.apple.com/guide/deployment/dep575bfed86) (Apple Support): Apple's rules for required and optional apps, updates and removal, without naming the daemon.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss managedappdistributiond

Seen it use too much CPU, or know what is missing here? [Open an issue about managedappdistributiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedappdistributiond%3A%20&process=managedappdistributiond) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedappdistributiond%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedappdistributiond.md)
