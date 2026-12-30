---
name: "ctkd"
summary: "Loads smart card token drivers, keeps token sessions open, and connects smart cards to the rest of macOS."
summary_basis: documented
path: "/System/Library/Frameworks/CryptoTokenKit.framework/ctkd"
kind: daemon
launchd_labels: ["com.apple.ctkd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ctkd

Loads smart card token drivers, keeps token sessions open, and connects smart cards to the rest of macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_ctkd |
| Starts | On demand |
| Connected with | Smart card login and authorization, PIV cards and security keys used as smart cards, such as YubiKey, Apps that add tokens through CryptoTokenKit extensions, Certificates on a smart card used for signing, encryption and websites |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ctkd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ctkd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ctkd%3A%20&process=ctkd) |

## What it does

Part of Apple's CryptoTokenKit framework, it lets apps use keys and certificates on tokens that are built in, attached, or reached over a network. Two copies are normal: a daemon running as \_ctkd, which also offers the smart card slot services, and an agent running as the logged-in user.

**History.** CryptoTokenKit is available from macOS 10.10, with always-available persistent tokens from 10.15.4. The ctkd man page is dated November 16, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ctkd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CryptoTokenKit.framework/ctkd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 4.1 to 4.3 MB in up to 2 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Token drivers would not load and sessions would not be maintained, so smart card login and certificates on cards would likely fail. (inferred)
- When ctkd restarts, a running app that manages tokens can keep a stale connection. Its later token updates appear to succeed but do not reach the new ctkd. ([reported](https://developer.apple.com/forums/tags/cryptotokenkit))

**Supported way to turn it off.** sudo defaults write /Library/Preferences/com.apple.security.smartcard allowSmartCard -bool FALSE turns off smart cards for login and authorization, but not for signing and encryption. No source says that it stops ctkd.

## Why it gets busy

- The Mac wakes with a security key attached: one report says ctkd detects the YubiKey again and briefly opens it. ([reported](https://github.com/Yubico/yubioath-flutter/issues/2317))
- A smart card or token is inserted, so a driver must load and a session start. (inferred)

## What you can do

- If certificates from a third-party token extension do not appear on macOS 13 or later, ask the vendor to check that the extension's bundle ID is a direct child of the container app's. **Risk:** Only the developer can change this, with a new build and matching provisioning profiles. ([reported](https://developer.apple.com/forums/thread/717504))
- For developers: if token updates silently fail after ctkd restarts, restart the container app. One developer also updated the token's keychain items from the app extension, which is recreated with ctkd. **Risk:** The reporting developer says the extension is short-lived and using the keychain from it does not appear to be a supported pattern. ([reported](https://developer.apple.com/forums/tags/cryptotokenkit))
- To diagnose a card, run: sudo defaults write /Library/Preferences/com.apple.security.smartcard Logging -bool true. Reconnect the reader, then read the com.apple.CryptoTokenKit subsystem in the system log. **Risk:** Security and privacy risk: messages exchanged with the card are written to the system log. Logging must be turned on again for each new reader connection. ([documented](https://keith.github.io/xcode-man-pages/SmartCardServices.7.html))
- To turn off only the built-in PIV driver: sudo defaults write /Library/Preferences/com.apple.security.smartcard DisabledTokens -array com.apple.CryptoTokenKit.pivtoken **Risk:** Prevents built-in PIV tokens. Apple's page does not describe the side effects, but cards that rely on this driver will probably stop working, including for login. ([documented](https://support.apple.com/guide/deployment/dep7b2ede1e3/web))

## What it can reach

- **Entitlements:** 23, among them security controls (1), credentials and keys (8), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ctkd.slot-client`, `com.apple.ctkd.slot-registry`, `com.apple.ctkd.token-client`.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.class.wku`, `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.ctk.slot-type`, `com.apple.private.keychain.allow-update-tokens`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.frontboard.launchapplications`, `com.apple.internal.nfc.allow.backgrounded.session`, `com.apple.internal.nfc.ignore.appstate`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.reader.internal`, `com.apple.private.audit.user`, `com.apple.private.extension-host.ctk-tokens`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.smartcard`, `com.apple.springboard.remote-alert`, `seatbelt-profiles`

</details>

## Files

- `/Library/Preferences/com.apple.security.smartcard.plist`: System-wide smart card preferences, such as allowSmartCard, UserPairing, DisabledTokens and Logging. ([source](https://support.apple.com/guide/deployment/dep7b2ede1e3/web))
- `/private/etc/SmartcardLogin.plist`: Optional attribute mapping and trusted certificate authorities for smart card login. Not shown to be ctkd's own file. ([source](https://support.apple.com/guide/deployment/dep7b2ede1e3/web))

## Management profile keys

- `com.apple.security.smartcard: allowSmartCard`: If false, smart cards are disabled for logins, authorizations and screen saver unlocking. Other uses, such as signing email and web access, still work. A change needs a restart. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.smartcard.yaml))
- `com.apple.security.smartcard: UserPairing`: If false, users do not get the pairing dialog. Existing pairings still work. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.smartcard.yaml))
- `com.apple.security.smartcard: enforceSmartCard`: If true, users can only log in or authenticate with a smart card. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.smartcard.yaml))

## launchd jobs

- `com.apple.ctkd` (daemon): `/System/Library/LaunchDaemons/com.apple.ctkd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS 7.5.0: systray stops working after wake. Helper keeps reusing a PC/SC connection invalidated by a card reset](https://github.com/Yubico/yubioath-flutter/issues/2317) (GitHub (Yubico), 2026-12-14): Logs show ctkd and Yubico Authenticator competing for a YubiKey after wake on macOS 27.2.1.
2. [CryptoTokenKit not working on Ventura](https://developer.apple.com/forums/thread/717504) (Apple Developer Forums, 2022-10): Long thread with Apple replies and a bundle ID fix confirmed by the original poster.
3. [TKTokenDriverConfiguration becomes permanently unusable after ctkd process restart](https://developer.apple.com/forums/thread/820940) (Apple Developer Forums, 2026): What a token app loses when ctkd restarts, and one developer's workaround.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss ctkd

Seen it use too much CPU, or know what is missing here? [Open an issue about ctkd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ctkd%3A%20&process=ctkd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ctkd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ctkd.md)
