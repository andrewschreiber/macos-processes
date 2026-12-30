---
name: "system_installd"
summary: "Background daemon that, according to security researchers, installs packages signed by Apple, while installd handles third-party packages."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/PackageKit.framework/Resources/system_installd"
kind: daemon
launchd_labels: ["com.apple.system_installd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# system\_installd

Background daemon that, according to security researchers, installs packages signed by Apple, while installd handles third-party packages.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Installation of Apple-signed packages, Apple system data and security updates delivered as packages |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about system\_installd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22system_installd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=system_installd%3A%20&process=system_installd) |

## What it does

It is a launchd daemon that runs as root and belongs to the private PackageKit framework. Apple's man page says the system uses it during package installation and that it should not be invoked manually. It holds the entitlement com.apple.rootless.install.heritable, which lets it and its child processes write to locations protected by System Integrity Protection (SIP). When a package contains install scripts, those scripts run as its children, so defenders may see shells below it in the process tree.

**History.** The man page is dated January 31, 2017. Researchers report that Apple's January 2022 fix for CVE-2022-22583 moved Apple-signed packages from a random path in /tmp to a restricted sandbox path. According to Iru, Apple later listed package IDs whose scripts lose SIP privileges.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.system_installd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PackageKit.framework/Resources/system_installd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 2.81 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Installation of Apple-signed packages would probably fail or wait. ([inferred](https://trendmicro.com/en_us/research/22/k/cve-2019-8561-a-hard-to-banish-packagekit-framework-vulnerabilit.html))

## Why it gets busy

- A package is being installed. (documented)
- An Apple-signed package runs its post-install scripts as child processes. ([reported](https://www.microsoft.com/security/blog/2021/10/28/microsoft-finds-new-macos-vulnerability-shrootless-that-could-bypass-system-integrity-protection/))

**Normal or not?** In /var/log/install.log, a completed install has a \\"Begin install\\" line and a later \\"End install\\" line. A 2018 example shows Time Machine backups suspended during the install.

## What you can do

- Open /var/log/install.log in Console and check the system\_installd lines for the package name and "End install". **Risk:** None, only reads a log. ([reported](https://eclecticlight.co/2018/01/17/how-your-mac-can-download-an-old-security-update-by-accident/))

## What it can reach

- **Entitlements:** 11, among them private user data (1), protected system storage (1), security controls (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.system_installd`, `com.apple.system_installd.CacheDelete`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.access.delete`

**Protected system storage:** `com.apple.rootless.install.heritable`

**Security controls:** `com.apple.private.security.syspolicy.package-installation`, `com.apple.private.security.syspolicy.package-verification`

**Other:** `com.apple.private.apfs.create-synthetic-symlink-folder`, `com.apple.private.launchservices.cansetapplicationstrusted`, `com.apple.private.package_script_service.allow`, `com.apple.private.responsibility.set-arbitrary`, `com.apple.private.responsibility.set-hosted-properties`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.spindump.generatespindump`

</details>

## Files

- `/var/log/install.log`: Shared installer log; this process's lines carry its name and the prefix PackageKit. ([source](https://eclecticlight.co/2018/01/17/how-your-mac-can-download-an-old-security-update-by-accident/))

## launchd jobs

- `com.apple.system_installd` (daemon): `/System/Library/LaunchDaemons/com.apple.system_installd.plist`

## Security history

- [CVE-2022-22583](https://support.apple.com/en-us/102848), fixed in macOS Monterey 12.2: An application may be able to access restricted files. Apple names the component PackageKit, not this process.
- [CVE-2021-30892](https://support.apple.com/103236), fixed in macOS Monterey 12.0.1: A malicious application may be able to modify protected parts of the file system. Apple names the component zsh, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Finding vulnerabilities in Apple packages](https://www.iru.com/blog/finding-vulnerabilities-in-apple-packages) (Iru, 2025-09-09): Covers flaws in Apple's own packages and Apple's lists limiting their install scripts.
2. [Microsoft finds new macOS vulnerability, Shrootless, that could bypass System Integrity Protection](https://www.microsoft.com/security/blog/2021/10/28/microsoft-finds-new-macos-vulnerability-shrootless-that-could-bypass-system-integrity-protection/) (Microsoft Security Blog, 2021-10-28): Explains the SIP entitlement, its inheritance by child processes, and what Microsoft detects.
3. [A Technical Analysis of CVE-2022-22583 and CVE-2022-32800](https://www.trendmicro.com/en/research/22/l/a-technical-analysis-of-cve-2022-22583-and-cve-2022-32800.html) (Trend Micro, 2022-12-21): Shows how the install sandbox is stored and how Apple's patch separated it from installd.
4. [CVE-2019-8561: A Hard-to-Banish PackageKit Framework Vulnerability](https://trendmicro.com/en_us/research/22/k/cve-2019-8561-a-hard-to-banish-packagekit-framework-vulnerabilit.html) (Trend Micro, 2022-11-11): Describes install signature checks and a PackageKit flaw Apple addressed again in macOS 13.
5. [How your Mac can download an old ‘security’ update by accident](https://eclecticlight.co/2018/01/17/how-your-mac-can-download-an-old-security-update-by-accident/) (The Eclectic Light Company, 2018-01-17): Walks through real log lines from an unexpected Apple package install.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss system\_installd

Seen it use too much CPU, or know what is missing here? [Open an issue about system\_installd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=system_installd%3A%20&process=system_installd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22system_installd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/system_installd.md)
