---
name: "installd"
summary: "Installs software packages (.pkg files) when an installer package runs. Apple says it should not be started by hand."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PackageKit.framework/Resources/installd"
kind: daemon and agent
launchd_labels: ["com.apple.installd.user","com.apple.installd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# installd

Installs software packages (.pkg files) when an installer package runs. Apple says it should not be started by hand.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Installer app and .pkg files, installer command, App installs and updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about installd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installd%3A%20&process=installd) |

## What it does

Part of Apple's private PackageKit framework, it has two launchd jobs: a root daemon and an agent that runs as the logged-in user. Security researchers report that a second daemon, system\_installd, handles Apple-signed packages and has an entitlement, which installd lacks, to write to protected system locations.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.installd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PackageKit.framework/Resources/installd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Installer packages that depend on it would probably fail to install, including third-party .pkg files. (inferred)

## Why it gets busy

- Installing a large app or game. ([reported](https://www.sir-apfelot.de/was-ist-installd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-57954/))
- Downloading or installing app updates, especially several apps of a suite at once. ([reported](https://www.sir-apfelot.de/was-ist-installd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-57954/))
- Uninstalling a large app. ([reported](https://www.sir-apfelot.de/was-ist-installd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-57954/))

**Normal or not?** One Mac blog reports that temporary CPU and memory use is normal during installs, updates and uninstalls. Look closer if it continues afterward.

## What you can do

- If a package install fails on macOS 13 because files cannot be moved to a protected folder, give Full Disk Access to the app that starts it, such as Terminal or Installer. **Risk:** Exposes protected data, such as mail and messages, to that app. Remove the access after the install. ([reported](https://developer.apple.com/forums/thread/724202))

## What it can reach

- **Entitlements:** 10, among them private user data (2), protected system storage (2), security controls (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.installd.user`, `com.apple.installd`, `com.apple.installd.CacheDelete`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.check-allow-on-responsible-process`, `com.apple.private.tcc.manager.access.delete`

**Protected system storage:** `com.apple.private.security.storage.AppStoreSandboxes`, `com.apple.private.security.storage.InstallerSandboxes`

**Security controls:** `com.apple.private.security.syspolicy.package-installation`, `com.apple.private.security.syspolicy.package-verification`

**Other:** `com.apple.private.package_script_service.allow`, `com.apple.private.responsibility.set-arbitrary`, `com.apple.private.responsibility.set-hosted-properties`, `com.apple.private.spindump.generatespindump`

</details>

## Files

- `/Library/InstallerSandboxes/.PKInstallSandboxManager`: Working area for packages during an install; PackageKit removes a package's sandbox when it ends. Apple-signed packages for the system volume use a separate, protected folder. ([source](https://www.trendmicro.com/en_us/research/22/l/a-technical-analysis-of-cve-2022-22583-and-cve-2022-32800.html))

## launchd jobs

- `com.apple.installd.user` (agent): `/System/Library/LaunchAgents/com.apple.installd.user.plist`
- `com.apple.installd` (daemon): `/System/Library/LaunchDaemons/com.apple.installd.plist`

## Security history

- [CVE-2024-27822](https://support.apple.com/en-by/120903), fixed in macOS Sonoma 14.5: An app may be able to gain root privileges. Apple names the component PackageKit, not this process.
- [CVE-2024-27824](https://support.apple.com/en-by/120903), fixed in macOS Sonoma 14.5: An app may be able to elevate privileges. Apple names the component PackageKit, not this process.
- [CVE-2024-44305](https://support.apple.com/120911), fixed in macOS Sonoma 14.6: An app may be able to gain root privileges. Apple names the component PackageKit, not this process.
- [CVE-2024-40781](https://support.apple.com/120911), fixed in macOS Sonoma 14.6: A local attacker may be able to elevate their privileges. Apple names the component PackageKit, not this process.
- [CVE-2024-40823](https://support.apple.com/120911), fixed in macOS Sonoma 14.6: An app may be able to access user-sensitive data. Apple names the component PackageKit, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How Apple Mitigates Vulnerabilities in Installer Scripts](https://www.iru.com/blog/apple-mitigates-vulnerabilities-installer-scripts) (Iru, 2024-03-15): How installd differs from system\_installd, and how PackageKit restricts or rewrites risky installer scripts.
2. [\[installd/PackageKit\] Known issue with trashed sandbox?](https://developer.apple.com/forums/thread/724202) (Apple Developer Forums): Package installs that fail when the installer sandbox disappears, and Ventura's Full Disk Access requirement.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss installd

Seen it use too much CPU, or know what is missing here? [Open an issue about installd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installd%3A%20&process=installd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/installd.md)
