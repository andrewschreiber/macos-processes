---
name: "authd"
summary: "Decides whether an app or service may perform a protected action, by checking requests against the macOS authorization database."
summary_basis: reported
path: "/System/Library/Frameworks/Security.framework/Versions/A/XPCServices/authd.xpc/Contents/MacOS/authd"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# authd

Decides whether an app or service may perform a protected action, by checking requests against the macOS authorization database.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Administrator password prompts, System Settings changes that need an administrator, Authorization plug-ins from security products, The security authorizationdb command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about authd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22authd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=authd%3A%20&process=authd) |

## What it does

This XPC service in Security.framework evaluates the rule for a named right, such as system.privilege.admin, which can call authorization plug-ins or lead to a password dialog displayed by SecurityAgent. Its entitlements also cover FileVault keystore access, LocalAuthentication credentials and sending authorization events to Endpoint Security.

**History.** Older macOS versions logged to /var/log/authd.log; a developer reported it gone in macOS 10.13 High Sierra, with messages in the unified log instead.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.authd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/Versions/A/XPCServices/authd.xpc/Contents/MacOS/authd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.36 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.7 to 2.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps and services that request a right would probably get errors, so actions needing administrator approval would fail. (inferred)

## Why it gets busy

- A management agent or tool requests a right repeatedly. One admin traced a systemsetup call every 15 minutes that woke authd, then SecurityAgent. ([reported](https://developer.apple.com/forums/thread/836061))
- A right is evaluated through a chain of authorization plug-ins, for example on a managed Mac with a privilege management product. ([reported](https://developer.apple.com/forums/thread/807112))

## What you can do

- If windows lose keyboard focus during silent authorization checks on macOS 26, test macOS 26.6 or later; Apple's support engineer pointed to improvements in a 26.6 beta. **Risk:** Not confirmed to fix every case. Test authorization plug-ins first. ([reported](https://developer.apple.com/forums/thread/807112))
- If a right fails, search the unified log in Console for "Failed to authorize right", including info and debug messages, to find the right and the client. **Risk:** Only reads logs; does not repair the rule. ([reported](https://developer.apple.com/forums/thread/86537))

## What it can reach

- **Entitlements:** 10, among them protected system storage (3), security controls (2), credentials and keys (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.authdb`, `com.apple.rootless.storage.ExtensibleSSO`, `com.apple.rootless.volume.Preboot`

**Security controls:** `com.apple.private.amfi.version-restriction`, `com.apple.private.endpoint-security.submit.authorization`

**Credentials and keys:** `com.apple.keystore.console`, `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.ExtractCredential`

**Other:** `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.security.clear-library-validation`

</details>

## Files

- `/var/db/auth.db`: SQLite database of rights and rules. Apple's support engineer says its location and format are not API and may change. ([source](https://developer.apple.com/forums/thread/86537))
- `/System/Library/Security/authorization.plist`: Default rights and rules used to first build the database. ([source](https://angelica.gitbook.io/hacktricks/macos-hardening/macos-security-and-privilege-escalation/macos-security-protections/macos-authorizations-db-and-authd))

## Security history

- [CVE-2026-112430](https://support.apple.com/en-us/149521), fixed in macOS 27.2: An app may be able to gain root privileges. Apple names the component Security, not this process.
- [CVE-2017-2535](https://support.apple.com/en-us/HT207797), fixed in macOS 10.12.5: An application may be able to escape its sandbox. Apple names the component Security, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SecurityAgent taking focus for plugin in macOS 26.1](https://developer.apple.com/forums/thread/807112) (Apple Developer Forums, 2025): Long thread on focus stealing, with a reproduction and replies from Apple's support engineer.
2. [SecurityAgent stealing keyboard focus on macOS 26 Tahoe — confirmed chain via exec logs](https://developer.apple.com/forums/thread/836061) (Apple Developer Forums, 2026): How one admin traced repeated requests to a management agent.
3. [ZDI-17-356](https://zerodayinitiative.com/advisories/ZDI-17-356) (Zero Day Initiative, 2017-05-18): Advisory tying CVE-2017-2535, listed by Apple under Security, to authd.
4. [Adding a new security right](https://developer.apple.com/forums/thread/86537) (Apple Developer Forums, 2017): Apple's support engineer on custom rights, inspecting the database and its documentation limits.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss authd

Seen it use too much CPU, or know what is missing here? [Open an issue about authd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=authd%3A%20&process=authd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22authd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/authd.md)
