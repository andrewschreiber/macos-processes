---
name: "csrutil"
summary: "Shows and changes System Integrity Protection (SIP) settings. A launchd job, com.apple.csrutil.report, also runs it as root."
summary_basis: documented
path: "/usr/bin/csrutil"
kind: daemon
launchd_labels: ["com.apple.csrutil.report"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# csrutil

Shows and changes System Integrity Protection (SIP) settings. A launchd job, com.apple.csrutil.report, also runs it as root.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | System Integrity Protection (SIP), Signed system volume (authenticated root), macOS Recovery and Startup Security Utility, Security compliance checks |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about csrutil](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22csrutil%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=csrutil%3A%20&process=csrutil) |

## What it does

Anyone can read the SIP state with csrutil status in a normal session, but turning SIP on or off has to be done from Recovery. On Apple silicon, csrutil changes SIP fields in the LocalPolicy, a file signed by the Secure Enclave. Its authenticated-root subcommand controls the separate check on the sealed system volume. No public source found explains the com.apple.csrutil.report job; judging by its name, it probably reports the SIP state.

**History.** SIP's file system protections arrived with OS X El Capitan in 2015. Apple's guide from that era says NVRAM stores the SIP configuration; on Apple silicon, the LocalPolicy now does.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.csrutil"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/bin/csrutil`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Compliance checks that read csrutil status, such as the macOS 26 STIG check, probably cannot confirm SIP. ([inferred](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277165))

## Why it gets busy

**Normal or not?** Elastic says managed apps and system health utilities run csrutil status, but so does malware, so look at which app started it.

## What you can do

- If csrutil status does not show SIP as enabled, run csrutil enable in Terminal in Recovery, then restart. **Risk:** Applies to all macOS installations on the machine, per Apple's archived guide. ([documented](https://developer.apple.com/library/archive/documentation/Security/Conceptual/System_Integrity_Protection_Guide/ConfiguringSystemIntegrityProtection/ConfiguringSystemIntegrityProtection.html))
- If csrutil says it needs to be executed from Recovery OS, run the same change in Terminal in Recovery. Status checks work in a normal session. **Risk:** Turning off any SIP feature on Apple silicon likely requires Reduced Security in Startup Security Utility. ([reported](https://eclecticlight.co/2024/08/21/controlling-system-integrity-protection-using-csrutil-a-reference/))
- If you develop an app, do not depend on csrutil status to detect SIP; an Apple engineer advises against it. **Risk:** The engineer knows of no supported way to detect SIP. ([documented](https://developer.apple.com/forums/thread/783186))

## What it can reach

- **Entitlements:** 11, among them protected system storage (4), security controls (1), credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.volume.Preboot`, `com.apple.rootless.volume.Recovery`, `com.apple.rootless.volume.iSCPreboot`, `com.apple.rootless.volume.iSCRecovery`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.private.iokit.nvram-csr`, `com.apple.private.iokit.system-nvram-allow`

**Other:** `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.bootability`

</details>

## launchd jobs

- `com.apple.csrutil.report` (daemon): `/System/Library/LaunchDaemons/com.apple.csrutil.report.plist`

## Security history

We found no Apple security entry that names it. There may be one.

- MITRE ATT&CK [T1518.001](https://attack.mitre.org/techniques/T1518/001/) (abused): XCSSET searches firewall configuration files located in /Library/Preferences/ and uses csrutil status to determine if System Integrity Protection is enabled.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Controlling System Integrity Protection using csrutil: a reference](https://eclecticlight.co/2024/08/21/controlling-system-integrity-protection-using-csrutil-a-reference/) (The Eclectic Light Company, 2024-08-21): Lists csrutil options, what each SIP feature covers, and which combinations bring up a warning.
2. [Contents of a LocalPolicy file for a Mac with Apple silicon](https://support.apple.com/guide/security/contents-a-localpolicy-file-mac-apple-silicon-secc745a0845/web) (Apple Platform Security): Apple explains each SIP field csrutil can change on Apple silicon.
3. [Proper Approach to Programmatically Determine SIP State](https://developer.apple.com/forums/thread/783186) (Apple Developer Forums, 2025-05): An Apple engineer's advice on detecting SIP from apps.
4. [When SIP status is unknown, SilentKnight and silnite can be foxed](https://eclecticlight.co/2022/10/18/when-sip-status-is-unknown-silentknight-and-silnite-can-be-foxed/) (The Eclectic Light Company, 2022-10-18): A case where csrutil kept reporting an unknown status after SIP was enabled in Recovery, and what cleared it.
5. [Suspicious SIP Check by macOS Application](https://www.elastic.co/docs/reference/security/prebuilt-rules/rules/macos/discovery_suspicious_sip_check) (Elastic): A detection rule for apps that run csrutil status, with false positives.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss csrutil

Seen it use too much CPU, or know what is missing here? [Open an issue about csrutil](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=csrutil%3A%20&process=csrutil) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22csrutil%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/csrutil.md)
