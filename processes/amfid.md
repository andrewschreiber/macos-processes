---
name: "amfid"
summary: "Background daemon of Apple Mobile File Integrity (AMFI), which checks app signatures, entitlements and provisioning profiles."
summary_basis: documented
path: "/usr/libexec/amfid"
kind: daemon
launchd_labels: ["com.apple.MobileFileIntegrity"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# amfid

Background daemon of Apple Mobile File Integrity (AMFI), which checks app signatures, entitlements and provisioning profiles.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | App launch, Code signing, Entitlements and provisioning profiles, System extensions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about amfid](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amfid%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amfid%3A%20&process=amfid) |

## What it does

AMFI also has a kernel extension; launchd starts amfid when the system loads its jobs, and Apple says it is not meant to be run directly. According to The Eclectic Light Company, amfid calls trustd to evaluate trust in certificates, and its log entries appear early in a program's launch, before the Gatekeeper assessment.

**History.** AMFI originated in iOS. The Eclectic Light Company says it seems to have moved to macOS in Sierra or before. The amfid man page is dated April 23, 2014.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.amfid"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/amfid`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the launch of programs that need this daemon's signature, entitlement or provisioning profile check. (inferred)

## Why it gets busy

- A launched program's signature is checked. One log comparison found this slower in Sequoia 15.4.1 than in Ventura 13.4.1, probably because hashes were recomputed. ([reported](https://eclecticlight.co/2025/05/04/last-week-on-my-mac-checking-code-can-take-longer-now/))

**Normal or not?** Log entries from AMFI and amfid are common, even when a Mac seems idle, according to The Eclectic Light Company in 2018. Their presence alone does not show a problem.

## What you can do

- For developers: if amfid logs error -413 "No matching profile found", check that the embedded provisioning profile covers the bundle ID of the exact app or extension that fails, as one report proposes for a system extension. **Risk:** The bundle must be signed again with a matching profile from the Apple developer account. The report was closed without a confirmed fix. ([reported](https://github.com/obsproject/obs-studio/issues/13995))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 8, among them private user data (1), protected system storage (1), security controls (1), credentials and keys (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.MobileFileIntegrity`, `com.apple.amfi.lockdown`, `com.apple.amfi.nsxpc`, `com.apple.amfi.xpc`.
- **Network:** A 2018 log shows trustd, not amfid itself, fetching a certificate revocation list from crl.apple.com for amfid.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.amfid`

**Security controls:** `com.apple.private.amfi.developer-mode-control`

**Credentials and keys:** `com.apple.keystore.keybag.load`

**Kernel and hardware:** `com.apple.private.iokit.nvram-read-access`, `com.apple.private.iokit.nvram-write-access`, `com.apple.security.exception.iokit-user-client-class`

**Other:** `com.apple.developer.hardened-process`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.MobileFileIntegrity.plist`: The launchd job that starts amfid as root. ([source](https://eclecticlight.co/2018/12/29/amfi-checking-file-integrity-on-your-mac/))
- `/Library/Preferences/com.apple.security.coderequirements.plist`: amfid refers to this file. It was not normally present on standalone Macs in 2018. ([source](https://eclecticlight.co/2018/12/29/amfi-checking-file-integrity-on-your-mac/))
- `/Library/Preferences/com.apple.security.libraryvalidation.plist`: amfid refers to this file. It was not normally present on standalone Macs in 2018. ([source](https://eclecticlight.co/2018/12/29/amfi-checking-file-integrity-on-your-mac/))

## launchd jobs

- `com.apple.MobileFileIntegrity` (daemon): `/System/Library/LaunchDaemons/com.apple.MobileFileIntegrity.plist`

## Security history

- [CVE-2026-65381](https://support.apple.com/149035), fixed in macOS Golden Gate 27: A malicious app may be able to break out of its sandbox. Apple names the component AppleMobileFileIntegrity, not this process.
- [CVE-2024-40847](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to access sensitive user data. Apple names the component AppleMobileFileIntegrity, not this process.
- [CVE-2024-40848](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An attacker may be able to read sensitive information. Apple names the component AppleMobileFileIntegrity, not this process.
- [CVE-2024-44168](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to modify protected parts of the file system. Apple names the component AppleMobileFileIntegrity, not this process.
- [CVE-2024-44164](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to bypass Privacy preferences. Apple names the component AppleMobileFileIntegrity, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [OBS Studio issue 13995: camera extension fails validation](https://github.com/obsproject/obs-studio/issues/13995) (GitHub, 2026-10-05): Shows the log of a system extension rejected on macOS 26.7 and the reporter's unconfirmed diagnosis.
2. [Last Week on My Mac: Checking code can take longer now](https://eclecticlight.co/2025/05/04/last-week-on-my-mac-checking-code-can-take-longer-now/) (The Eclectic Light Company, 2025-05-04): Compares launch checks in Ventura and Sequoia step by step, with log times.
3. [AMFI: checking file integrity on your Mac](https://eclecticlight.co/2018/12/29/amfi-checking-file-integrity-on-your-mac/) (The Eclectic Light Company, 2018-12-29): Explains both parts of AMFI, with log entries from passed and failed checks.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss amfid

Seen it use too much CPU, or know what is missing here? [Open an issue about amfid](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amfid%3A%20&process=amfid) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amfid%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/amfid.md)
