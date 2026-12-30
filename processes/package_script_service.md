---
name: "package_script_service"
summary: "Runs the preinstall and postinstall scripts in installer packages (.pkg files) during installation."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/PackageKit.framework/Versions/A/XPCServices/package_script_service.xpc/Contents/MacOS/package_script_service"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# package\_script\_service

Runs the preinstall and postinstall scripts in installer packages (.pkg files) during installation.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/package_script_service)

## Why it gets busy

- A package script is doing long work, such as copying many gigabytes with rsync. ([developer.apple.com](https://developer.apple.com/forums/thread/791461), reported, not rechecked)
- A postinstall script is downloading data, as when the MacPorts installer syncs its ports tree. ([lists.macports.org](https://lists.macports.org/pipermail/macports-tickets/2024-September/345401.html), reported)

**Normal or not?** It is expected during a package install. The install log should show it executing a named preinstall or postinstall script, followed by that script's output, which shows how far a stalled script got.

## What you can do

- If an install stays at "Running package scripts", open Window \> Installer Log in Installer, show all logs, and search for package\_script\_service. It will probably show the running script and its last output. **Risk:** None from reading the log. Quitting mid-install may leave the software partly installed. ([scriptingosx.com](https://scriptingosx.com/2025/09/another-simple-package-policy-banner/), inferred)
- If your own package's script is ended after 10 minutes, move the work to a component-specific script and set BundleInstallScriptTimeout, in seconds, in the pkgbuild component property list. **Risk:** Requires rebuilding the package. The key only works on versions newer than macOS 15.0, and a long limit lets a stuck script block the install longer. ([keith.github.io](https://keith.github.io/xcode-man-pages/pkgbuild.1.html), documented)

## Is package\_script\_service a virus?

The genuine package\_script\_service is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.package-script-service"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PackageKit.framework/Versions/A/XPCServices/package_script_service.xpc/Contents/MacOS/package_script_service`.

## Can I disable package\_script\_service?

- Packages that rely on it for their scripts would probably fail to install or be left incomplete. (inferred)

## What does package\_script\_service do?

It is an XPC service inside Apple's PackageKit framework. Security researcher Mickey Jin reports that launchd starts it, so it runs package scripts as root but without the System Integrity Protection bypass that system\_installd holds. Install logs show it setting the responsible process to the app that asked for the install, such as Installer or appstored, and then setting it back to itself. Script output appears in the install log under its name.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Installer app, Installer packages (.pkg), App Store installs of apps that include package scripts.

**History.** A 2021 conference talk already lists it as a parent of package scripts. Trend Micro says Apple added it to run scripts without the SIP bypass. The pkgbuild manual gives a default script limit of 10 minutes, which a developer forum reply says macOS 15 introduced.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 5, among them protected system storage (1). They show what it may do, not what it does.
- **Network:** No connections of its own are known, but its scripts can use the network. For example, the MacPorts postinstall script downloads its ports tree with rsync.

<details><summary>All 5 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.InstallerSandboxes`

**Other**

- `com.apple.private.responsibility.set-hosted-properties`
- `com.apple.private.responsibility.set-to-other`
- `com.apple.private.responsibility.set-to-self`
- `com.apple.private.spindump.generatespindump`

</details>

## Files

- `/Library/InstallerSandboxes/.PKInstallSandboxManager/`: Working folders for active installs. A log shows it running scripts from a Scripts folder here. ([source](https://developer.apple.com/forums/content/attachment/eb5c5122-7b66-459a-a960-43b4fc981662))
- `/tmp/PKInstallSandbox.*`: Temporary folder a script ran from in a test with the Installer app. ([source](https://scriptingosx.com/2025/09/another-simple-package-policy-banner/))

## Security history

- [CVE-2022-26690](https://support.apple.com/en-us/HT213183), fixed in macOS Monterey 12.3: A malicious application may be able to modify protected parts of the file system. Apple names the component PackageKit, not this process.
- [CVE-2022-32786](https://support.apple.com/en-us/HT213345), fixed in macOS Monterey 12.5: An app may be able to modify protected parts of the file system. Apple names the component PackageKit, not this process.

## Discussion elsewhere

1. [Installer package is terminated after 600 seconds](https://developer.apple.com/forums/thread/791461) (Apple Developer Forums, 2025): Shows the log line for a script ended at 600 seconds and debates whether package-level scripts can change the limit.
2. [Diving into an Old Exploit Chain and Discovering 3 new SIP-Bypass Vulnerabilities](https://www.trendmicro.com/en_gb/research/22/l/diving-into-an-old-exploit-chain-and-discovering-3-new-sip-bypas.html) (Trend Micro, 2022-12-20): Explains why Apple added the service and when scripts are sent to it, with technical vulnerability detail.
3. [\[MacPorts\] \#70809: Installer stuck on Running Package Scripts on macOS Sonoma 14.7](https://lists.macports.org/pipermail/macports-tickets/2024-September/345401.html) (MacPorts mailing list, 2024-09-19): Install log from a stuck installer report, ending while the postinstall script syncs the ports tree.
4. [Another Simple Package: Policy Banner](https://scriptingosx.com/2025/09/another-simple-package-policy-banner/) (Scripting OS X, 2025-09-06): Walks through a postinstall script and finding its lines in the Installer log.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about package\_script\_service](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=package_script_service%3A%20&process=package_script_service) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22package_script_service%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
