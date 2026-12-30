---
name: "CoreServicesUIAgent"
summary: "Shows Launch Services and Gatekeeper dialogs, such as new download checks, app launch errors and the default browser prompt."
summary_basis: reported
path: "/System/Library/CoreServices/CoreServicesUIAgent.app/Contents/MacOS/CoreServicesUIAgent"
kind: agent
launchd_labels: ["com.apple.coreservices.uiagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CoreServicesUIAgent

Shows Launch Services and Gatekeeper dialogs, such as new download checks, app launch errors and the default browser prompt.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Gatekeeper, Verifying window for downloaded apps, Default browser confirmation, App launch error messages, Open Anyway in Privacy & Security |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CoreServicesUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CoreServicesUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CoreServicesUIAgent%3A%20&process=CoreServicesUIAgent) |

## What it does

This launchd agent runs as the logged-in user and takes messages from other system frameworks through two Mach services, for code evaluation and quarantine. A 2019 analysis of macOS 10.15.2 found that it coordinates quarantine malware checks, passes the scan to the XProtect service, and does some Launch Services work for sandboxed apps, such as opening other apps.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreservices.uiagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/CoreServicesUIAgent.app/Contents/MacOS/CoreServicesUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.62 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Gatekeeper and quarantine dialogs would probably not appear, so downloaded apps may not open. (inferred)
- The default browser confirmation would probably not appear. (inferred)
- Some sandboxed apps could probably not open other apps. (inferred)

## Why it gets busy

- Checking a package installer or disk image that you just tried to open. ([reported](https://osxdaily.com/2022/10/14/how-to-fix-coreservicesuiagent-stuck-verifying-on-mac/))
- A stalled check, which can use a lot of CPU for a long time; OS X Daily suggests a damaged or incomplete download as the cause. ([reported](https://osxdaily.com/2022/10/14/how-to-fix-coreservicesuiagent-stuck-verifying-on-mac/))

**Normal or not?** A verifying window for a new download is normal, but one that stays stuck with high CPU use for a long time is not, according to OS X Daily.

## What you can do

- If the verifying window is stuck, force quit CoreServicesUIAgent in Activity Monitor. **Risk:** Ends the check; one reader notes that the app does not open afterward. Other open dialogs from the process would probably close too. ([reported](https://osxdaily.com/2022/10/14/how-to-fix-coreservicesuiagent-stuck-verifying-on-mac/))
- If the same file sticks again, download a new copy. **Risk:** Low; the page mentions none. ([reported](https://osxdaily.com/2022/10/14/how-to-fix-coreservicesuiagent-stuck-verifying-on-mac/))
- If macOS blocks an app that you trust, open System Settings \> Privacy & Security, scroll down and click Open Anyway. **Risk:** Saves the app as a security exception. Apple warns that software that is not signed and notarized may expose your Mac to malware. ([documented](https://support.apple.com/en-au/102445))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`, all files (Full Disk Access).
- **Entitlements:** 27, among them private user data (1), protected system storage (2), security controls (3), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreservices.code-evaluation`, `com.apple.coreservices.quarantine-resolver`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.LaunchServicesTemplateApp`, `com.apple.rootless.storage.com.apple.LaunchServicesTemplateApp.dv`

**Security controls:** `com.apple.private.security.syspolicy.gatekeeper.override-source`, `com.apple.private.syspolicy.malware-sampling`, `com.apple.private.xprotect`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`

**Other:** `com.apple.coreservices.appleevents.allowedtooverridesenderaudittoken`, `com.apple.private.AuthorizationServices`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.OAHSoftwareUpdate`, `com.apple.private.app-translocation.create`, `com.apple.private.appstored`, `com.apple.private.assessment.recording`, `com.apple.private.backgroundtaskmanagement.manage`, `com.apple.private.backgroundtaskmanagement.register`, `com.apple.private.ecosystem.rosettapreference`, `com.apple.private.ecosystem.unsupportedapplicationlist`, `com.apple.private.iscsuia`, `com.apple.private.launchservices.allowedtosetconnection.csuiagent`, `com.apple.private.launchservices.cansetapplicationstrusted`, `com.apple.private.launchservices.changedefaulthandlers`, `com.apple.private.launchservices.istemplateapplicationmanager`, `com.apple.private.security.appbundle-authority`, `com.apple.private.system_installd.connection`, `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.coreservices.uiagent.plist`: The launchd job that defines the agent and its Mach services; not user data. ([source](https://knight.sc/reverse%20engineering/2019/12/24/coreservicesuiagent-internals.html))

## Management profile keys

- `com.apple.systempolicy.control: EnableAssessment, AllowIdentifiedDevelopers`: Configures the Gatekeeper policy for app assessments, not this process itself. ([source](https://developer.apple.com/documentation/devicemanagement/systempolicycontrol.md))
- `com.apple.systempolicy.managed: DisableOverride`: Configures whether the Finder contextual menu can bypass the system policy, not this process itself. ([source](https://developer.apple.com/documentation/devicemanagement/systempolicymanaged.md))

## launchd jobs

- `com.apple.coreservices.uiagent` (agent): `/System/Library/LaunchAgents/com.apple.coreservices.uiagent.plist`

## Security history

- [CVE-2026-65368](https://support.apple.com/en-us/149523), fixed in macOS Sequoia 15.8.2: A maliciously crafted disk image may bypass Gatekeeper checks.
- [CVE-2026-65368](https://support.apple.com/en-md/149035), fixed in macOS Golden Gate 27: A maliciously crafted disk image may bypass Gatekeeper checks.
- [CVE-2025-43381](https://support.apple.com/en-us/125634), fixed in macOS Tahoe 26.1: A malicious app may be able to delete protected user data.
- [CVE-2024-44295](https://support.apple.com/en-qa/121564), fixed in macOS Sequoia 15.1: An app may be able to modify protected parts of the file system.
- [CVE-2024-44295](https://support.apple.com/en-by/121570), fixed in macOS Sonoma 14.7.1: An app may be able to modify protected parts of the file system.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How to Fix CoreServicesUIAgent Stuck Verifying on Mac](https://osxdaily.com/2022/10/14/how-to-fix-coreservicesuiagent-stuck-verifying-on-mac/) (OS X Daily, 2022-10-14): Steps for a stuck verifying window; reader comments confirm the force quit.
2. [CoreServicesUIAgent internals](https://knight.sc/reverse%20engineering/2019/12/24/coreservicesuiagent-internals.html) (knight.sc, 2019-12-24): Lists each message handler, its callers and which ones sandboxed apps may use, as of macOS 10.15.2.
3. [fix(cli): prefer standalone headless Chromium on macOS to avoid MDM default-browser prompt](https://github.com/wakamenori/agent-whiteboard/pull/21) (GitHub, 2026-12-25): Shows how a managed Chrome default browser policy can trigger prompts during automated screenshots, and one way to avoid them.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss CoreServicesUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about CoreServicesUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CoreServicesUIAgent%3A%20&process=CoreServicesUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CoreServicesUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coreservicesuiagent.md)
