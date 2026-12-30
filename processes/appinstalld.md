---
name: "appinstalld"
summary: "Installs apps packaged as IPA files, the format used for iPhone and iPad apps."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/MobileInstallation.framework/Support/appinstalld"
kind: daemon
launchd_labels: ["com.apple.appinstalld"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appinstalld

Installs apps packaged as IPA files, the format used for iPhone and iPad apps.

macOS 13 to 27 · Not seen running yet · daemon, runs as \_appinstalld

[Web page with charts](https://usesour.com/docs/macos/appinstalld)

## Why it gets busy

- Probably while an iPhone or iPad app is installed or updated, as the app is unpacked and its code signature checked. ([developer.apple.com](https://developer.apple.com/forums/content/attachment/6240df7a-dc5e-43b4-9caf-d36af674997b), inferred)

## Is appinstalld a virus?

The genuine appinstalld is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appinstalld"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileInstallation.framework/Support/appinstalld`.

## Can I disable appinstalld?

- Installing IPA files, such as iPhone and iPad apps, would probably fail. (inferred)

## What does appinstalld do?

launchd runs it under its own system account, \_appinstalld, and Apple's man page says it should not be invoked manually. It is separate from installd and system\_installd, which the man page lists as related tools.

**Starts.** On demand.

**Connected with.** iPhone and iPad apps on a Mac with Apple silicon, Running an iOS app on the Mac from Xcode.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 15, among them private user data (1), protected system storage (3), security controls (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.appinstalld`.

<details><summary>All 15 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.MobileIdentityService`
- `com.apple.private.security.storage.appinstalld`
- `com.apple.private.security.storage.installcoordinationd`

**Security controls**

- `com.apple.private.security.syspolicy.package-installation`

**Kernel and hardware**

- `com.apple.private.kernel.override-cpumon`

**Other**

- `com.apple.multitasking.termination`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.MobileInstallationHelperService.InstallCoordinationDaemonOpsEnabled`
- `com.apple.private.MobileInstallationHelperService.InstallDaemonOpsEnabled`
- `com.apple.private.MobileInstallationHelperService.allowed`
- `com.apple.private.coreservices.can-register-install-results`
- `com.apple.private.fpsd.client`
- `com.apple.private.mis.online_auth_agent`

</details>

## Files

- `/var/db/appinstalld`: Home folder of \_appinstalld, according to a third-party guide. ([source](https://www.ribbonmac.com/guides/installd-mac))
- `/var/db/appinstalld/Library/Caches/com.apple.mobile.installd.staging`: Staging folder. A macOS 15.5 log shows an app extracted here in a temporary subfolder for its signature check. ([source](https://developer.apple.com/forums/content/attachment/6240df7a-dc5e-43b4-9caf-d36af674997b))

## launchd jobs

- `com.apple.appinstalld` (daemon): `/System/Library/LaunchDaemons/com.apple.appinstalld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Xcode install failure log attached to an Apple Developer Forums post](https://developer.apple.com/forums/content/attachment/6240df7a-dc5e-43b4-9caf-d36af674997b) (developer.apple.com, 2025-07-28): Full Xcode error log for an iOS app that failed to install on macOS 15.5.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about appinstalld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appinstalld%3A%20&process=appinstalld) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appinstalld%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
