---
name: "securityd"
summary: "Handles keychain access and cryptographic operations, enforcing access controls and keeping private keys out of apps' memory."
summary_basis: documented
path: "/usr/sbin/securityd"
kind: daemon
launchd_labels: ["com.apple.securityd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# securityd

Handles keychain access and cryptographic operations, enforcing access controls and keeping private keys out of apps' memory.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | Login keychain, System keychain, Keychain Access, Keychain password prompts, security command-line tool |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about securityd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22securityd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=securityd%3A%20&process=securityd) |

## What it does

It offers the Mach service com.apple.SecurityServer and leaves any question to the user, such as a keychain password request, to the Security Agent. The man page lists authd and secd as related but separate daemons, and Help Net Security describes securityd as managing the login keychain.

**History.** Per the man page, it first appeared in Mac OS X 10.0 as the Security Server and was renamed in 10.4. In December 2026, researcher Nicolas Seriot reported that it had given the System keychain master key to local processes on macOS 15.7.4 through 27.3 beta 2, fixed in 27.3. Sources disagree on which CVE covers it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.securityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/securityd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Memory, login screen | 2.7 to 3 MB (4 runs) |
| CPU time, minimal VM image | 0.14 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps probably cannot read or save keychain items routed through securityd, or use private keys stored there. (inferred)
- When it crashed repeatedly on macOS 26.6.x, users got repeated login keychain password prompts and apps got invalid database handle errors. ([reported](https://developer.apple.com/forums/thread/844097), not rechecked)

## Why it gets busy

- Heavy keychain use by an app. One user saw constant CPU use after saving Bitbucket credentials in the keychain through SourceTree. ([reported](https://web.archive.org/web/20261118111142/https://discussions.apple.com/thread/254069060), not rechecked)
- Repeated crashes and relaunches on macOS 26.6.x. A developer logged 22 crashes in one week on one Mac. ([reported](https://developer.apple.com/forums/thread/844097), not rechecked)

**Normal or not?** It normally runs as root all the time, from system start. Repeated crash reports are not normal: an Apple support engineer said API calls from apps should never crash it.

## What you can do

- For repeated login keychain prompts with securityd crash reports on macOS 26.6.x, update macOS. An Apple support engineer believes 27.2 fixed the crash; a fix in 26.7.2 was not confirmed. **Risk:** Full system update; check app compatibility first. ([reported](https://developer.apple.com/forums/thread/844097), not rechecked)
- For the reported System keychain master key flaw, update to macOS 27.3, which the researcher says fixes it. **Risk:** Only the researcher confirms the fix; Apple's notes have no securityd entry or CVE for it. ([reported](https://theterminal.space/security/macos-securityd-system-keychain-master-key-no-cve))
- For developers: as Apple recommends, use the SecItem API and target the data protection keychain by default, not the older SecKeychain API. **Risk:** Items in a file-based keychain can only be read there, so consider migrating them. launchd daemons cannot use the data protection keychain. ([documented](https://developer.apple.com/documentation/technotes/tn3137-on-mac-keychains.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 11, among them private user data (1), protected system storage (2), security controls (1), credentials and keys (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.SecurityServer`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`, `com.apple.private.security.storage.SystemKeychain`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `com.apple.keystore.keybag.create`, `com.apple.private.applekeystored`, `com.apple.private.securityd.keychain`

**Other:** `com.apple.private.securityd.stash`, `com.apple.private.securityd.stash-agent-client`, `com.apple.security.script-restrictions`, `com.apple.security.smartcard`

</details>

## Files

- `~/Library/Keychains/login.keychain-db`: Each user's login keychain, the default file-based keychain, unlocked at login. ([source](https://eclecticlight.co/2023/08/07/an-introduction-to-keychains-and-how-theyve-changed))
- `/Library/Keychains`: The System keychain, with certificates and passwords needed for all users. ([source](https://eclecticlight.co/2023/08/07/an-introduction-to-keychains-and-how-theyve-changed))
- `/var/db/SystemKeys`: Protected entropy files, macOS 26.4 and later. A keychain file may need its match here to unlock, so Apple says backup products must include this directory. ([source](https://developer.apple.com/documentation/technotes/tn3137-on-mac-keychains.md))

## launchd jobs

- `com.apple.securityd` (daemon): `/System/Library/LaunchDaemons/com.apple.securityd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

- MITRE ATT&CK [T1555.002](https://attack.mitre.org/techniques/T1555/002/) (targeted): An adversary with root access may gather credentials by reading securityd's memory.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Repeated login Keychain prompts and securityd crash after app upgrade on macOS 26.6.x](https://developer.apple.com/forums/thread/844097) (Apple Developer Forums, 2026-08): Crash details, an Apple engineer's explanation of the concurrency bug, and fix status.
2. [macOS securityd System keychain master key flaw fixed in 27.3](https://theterminal.space/security/macos-securityd-system-keychain-master-key-no-cve) (theterminal.space, 2026-12-18): Compares the researcher's System keychain flaw claims with Apple's release notes.
3. [macOS vulnerability allowed Keychain and iOS app decryption without a password](https://www.helpnetsecurity.com/2025/09/04/macos-gcore-vulnerability-cve-2025-24204/) (Help Net Security, 2025-09-04): How an over-privileged gcore tool exposed securityd memory on macOS 15.0, and the fix in 15.3.
4. [Credentials from Password Stores: Securityd Memory](https://attack.mitre.org/techniques/T1555/002/) (MITRE ATT&CK): A detection strategy for suspicious access to securityd memory.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss securityd

Seen it use too much CPU, or know what is missing here? [Open an issue about securityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=securityd%3A%20&process=securityd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22securityd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/securityd.md)
