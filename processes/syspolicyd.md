---
name: "syspolicyd"
summary: "Decides whether software may be installed, loaded or run, performs Gatekeeper checks and manages the system policy database."
summary_basis: documented
path: "/usr/libexec/syspolicyd"
kind: daemon
launchd_labels: ["com.apple.security.syspolicy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# syspolicyd

Decides whether software may be installed, loaded or run, performs Gatekeeper checks and manages the system policy database.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/syspolicyd)

## Why is syspolicyd using so much CPU?

- First launch of downloaded software, when Gatekeeper checks the developer, notarization and alterations. ([support.apple.com](https://support.apple.com/guide/security/gatekeeper-and-runtime-protection-sec5599b66df/web), documented)
- Malware scans at launch. One test took 0.030 seconds on Ventura and 0.126 on Sequoia, while the XProtect rule file grew from 147 KB to 947 KB. A reader says scan time grows with app size. ([eclecticlight.co](https://eclecticlight.co/2025/05/04/last-week-on-my-mac-checking-code-can-take-longer-now/), reported)
- An app that repeatedly starts a helper, which can cause a new check each time. Codex desktop app users reported this in 2026, with high CPU and 8.5 GB of memory in one case. The exact cause is not confirmed. ([github.com](https://github.com/openai/codex/issues/25719), reported)

**Normal or not?** Work when an app opens is expected; one test on macOS 15.4.1 put the XProtect scan at about 0.13 seconds. Load that stays high while one app is open, with thousands of open files pointing to it, matches the reported runaway cases.

## What you can do

- Use lsof to see if syspolicyd holds thousands of open files from one app. If so, quit that app and see if the load drops. **Risk:** Listing files only reads. Quitting can lose unsaved work, and the load can return when the app reopens. ([community.openai.com](https://community.openai.com/t/codex-desktop-26-609-71450-on-macos-triggers-syspolicyd-fd-cpu-runaway/1383849), reported)
- Watch the system log for the process syspolicyd and the sender AppleSystemPolicy while you open the affected app. **Risk:** Read-only, but the output is large and technical. ([developer.apple.com](https://developer.apple.com/forums/thread/706442), documented)
- If you develop the app, run syspolicy\_check distribution on the app bundle (macOS 14 or later) to find many signing and notarization faults. **Risk:** Diagnostic only; Apple says it cannot diagnose a few issues. ([developer.apple.com](https://developer.apple.com/forums/thread/706442), documented)

## Is syspolicyd a virus?

The genuine syspolicyd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.syspolicyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/syspolicyd`.

## Can I disable syspolicyd?

- Other system components lose the policy verdict on what may be installed, loaded or executed. (inferred)
- App launches can freeze system-wide when it runs out of file descriptors, and spctl then fails with "Too many open files". ([community.openai.com](https://community.openai.com/t/codex-desktop-26-609-71450-on-macos-triggers-syspolicyd-fd-cpu-runaway/1383849), reported)

## What does syspolicyd do?

Log studies show this root daemon checking the notarization ticket and recording XProtect results at app launch. Its launchd job also offers separate services for program execution and kernel extensions.

**Starts.** On demand.

**Connected with.** Gatekeeper, App notarization checks, XProtect malware checks at app launch, Privacy & Security settings: Allow apps downloaded from, Kernel extension policy.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 41 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 2.53 s in the first hour after startup |
| Wakeups, idle desktop | 54 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 20 to 21 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, all files (Full Disk Access).
- **Entitlements:** 42, among them private user data (5), protected system storage (9), security controls (9), credentials and keys (3), kernel and hardware (2), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.AppleSystemPolicy.mig`, `com.apple.security.syspolicy`, `com.apple.security.syspolicy.exec`, `com.apple.security.syspolicy.kext`.
- **Network:** Looks up notarization tickets with Apple through CloudKit, even on Macs not signed in to iCloud. Apple lists api.apple-cloudkit.com on TCP port 443 for this. Gatekeeper's online checks also cover revoked developer certificates.

<details><summary>All 42 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.external.report`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage**

- `com.apple.private.security.storage.MobileIdentityService`
- `com.apple.private.security.storage.SystemPolicyConfiguration`
- `com.apple.private.security.storage.appinstalld`
- `com.apple.rootless.restricted-nvram-variables`
- `com.apple.rootless.storage.SystemPolicyConfiguration`
- `com.apple.rootless.volume.Preboot`
- `com.apple.rootless.volume.Recovery`
- `com.apple.rootless.volume.iSCPreboot`
- `com.apple.rootless.volume.iSCRecovery`

**Security controls**

- `com.apple.private.endpoint-security.submit.gatekeeper`
- `com.apple.private.endpoint-security.submit.xp`
- `com.apple.private.quarantine.control`
- `com.apple.private.security.bootpolicy`
- `com.apple.private.security.register-xprotect-profile`
- `com.apple.private.syspolicy.gatekeeper.settings-management`
- `com.apple.private.syspolicy.perform-evaluations`
- `com.apple.private.xprotect`
- `com.apple.private.xprotect.behavior-submit`

**Credentials and keys**

- `com.apple.keystore.filevault`
- `com.apple.private.LocalAuthentication.CallerName`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.private.iokit.nvram-panicmedic`
- `com.apple.private.iokit.system-nvram-allow`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemLaunchDaemonAccess`
- `com.apple.private.cloudkit.systemService`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.IASInstallerAuthAgent`
- `com.apple.private.bootability`
- `com.apple.private.cloudtelemetry`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.security.appbundle-authority`
- `com.apple.private.security.revoke`

</details>

## Files

- `/var/db/SystemPolicyConfiguration/SystemPolicy`: Master system policy database, per the man page. Older articles give /var/db/SystemPolicy.
- `/var/db/SystemPolicyConfiguration/ExecPolicy`: SQLite database of Gatekeeper scan results and execution history, protected by SIP. ([source](https://www.zscaler.com/blogs/cybersecurity-best-practices/gatekeeper))
- `/var/db/SystemPolicyConfiguration/KextPolicy`: SQLite database of kernel extension approvals. ([source](https://doc.sophos.com/central/Mobile/help/en-us/AdminHelp/Policies/MacDevice/KernelExtensionPolicy/))

## Management profile keys

- `com.apple.systempolicy.control: EnableAssessment`: True enables Gatekeeper; false disables it. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.systempolicy.control.yaml))
- `com.apple.systempolicy.control: AllowIdentifiedDevelopers`: True allows apps from the Mac App Store and identified developers; false allows only the Mac App Store. Has no effect unless EnableAssessment is true. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.systempolicy.control.yaml))
- `com.apple.systempolicy.control: EnableXProtectMalwareUpload`: If false, Gatekeeper does not ask to upload blocked malware to Apple. Needs macOS 15 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.systempolicy.control.yaml))

## launchd jobs

- `com.apple.security.syspolicy` (daemon): `/System/Library/LaunchDaemons/com.apple.security.syspolicy.plist`

## Security history

- [CVE-2021-30853](https://support.apple.com/en-us/HT212804), fixed in macOS Big Sur 11.6: A malicious application may bypass Gatekeeper checks. Apple names the component Gatekeeper, not this process.

## Discussion elsewhere

1. [Codex Desktop for macOS repeatedly triggers syspolicyd / trustd CPU and memory runaway](https://github.com/openai/codex/issues/25719) (GitHub, 2026-06-01): Long thread with measurements on several macOS versions, competing explanations, and workarounds that did and did not help.
2. [Resolving Trusted Execution Problems](https://developer.apple.com/forums/thread/706442) (Apple Developer Forums, 2025-08-06): Steps to diagnose blocked apps, with the full log command.
3. [Last Week on My Mac: Checking code can take longer now](https://eclecticlight.co/2025/05/04/last-week-on-my-mac-checking-code-can-take-longer-now/) (The Eclectic Light Company, 2025-05-04): Ventura and Sequoia timings, and a debate about slow app launches.
4. [Codex Desktop 26.609.71450 on macOS triggers syspolicyd FD/CPU runaway](https://community.openai.com/t/codex-desktop-26-609-71450-on-macos-triggers-syspolicyd-fd-cpu-runaway/1383849) (OpenAI Developer Community, 2026-06-16): Shows the file descriptor pattern in lsof and lists failed fixes.
5. [How does Ventura check an app's security?](https://eclecticlight.co/2023/03/09/how-does-ventura-check-an-apps-security/) (The Eclectic Light Company, 2023-03-09): Follows the checks through the log, from Gatekeeper assessment to XProtect result.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about syspolicyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=syspolicyd%3A%20&process=syspolicyd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22syspolicyd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
