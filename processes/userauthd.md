---
name: "userauthd"
summary: "Manages macOS user authentication data, such as password verifiers, recovery keys and smart cards, and handles login, logout, lock, unlock and verification."
summary_basis: documented
path: "/System/Library/Frameworks/LocalAuthentication.framework/Support/userauthd"
kind: daemon
launchd_labels: ["com.apple.LocalAuthentication.userauthd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# userauthd

Manages macOS user authentication data, such as password verifiers, recovery keys and smart cards, and handles login, logout, lock, unlock and verification.

macOS 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/userauthd)

## Is userauthd a virus?

The genuine userauthd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.LocalAuthentication.userauthd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/LocalAuthentication.framework/Support/userauthd`.

## What does userauthd do?

This root launchd daemon in the LocalAuthentication framework can add, remove and reset authentication methods, including SRP and NTLM verifiers, and tracks whether each is available or locked out, per its man page, which says not to run it directly. Its entitlements refer to the system keystore and Apple Credential Manager.

**Starts.** On demand.

**Connected with.** User account passwords, Login and screen unlock, Smart cards, Recovery keys.

**History.** Its man page is dated August 5, 2025. In a post excerpted by Michael Tsai in October 2026, Bob Gendler calls the daemon new and believes, without confirmation in the excerpt, that it is behind a keychain unlocking change after macOS 26.4.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 6, among them credentials and keys (5), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.LocalAuthentication.userauthd`.

<details><summary>All 6 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.device`
- `com.apple.keystore.device.verify`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.oti.config.allow`
- `com.apple.private.applekeystored`

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

</details>

## launchd jobs

- `com.apple.LocalAuthentication.userauthd` (daemon): `/System/Library/LaunchDaemons/com.apple.LocalAuthentication.userauthd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [userauthd(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/userauthd.8.html) (keith.github.io, 2025-08-05): Apple's man page, readable without a Mac.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about userauthd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=userauthd%3A%20&process=userauthd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22userauthd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
