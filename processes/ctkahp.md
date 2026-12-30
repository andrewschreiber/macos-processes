---
name: "ctkahp"
summary: "Apple's CryptoTokenKit agent, which performs smart card tasks for users and gives authentication hints to other parts of macOS."
summary_basis: documented
path: "/System/Library/Frameworks/CryptoTokenKit.framework/ctkahp.bundle/Contents/MacOS/ctkahp"
kind: daemon and agent
launchd_labels: ["com.apple.CryptoTokenKit.ahp.agent","com.apple.CryptoTokenKit.ahp"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ctkahp

Apple's CryptoTokenKit agent, which performs smart card tasks for users and gives authentication hints to other parts of macOS.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Smart card login and screen unlock, Smart card pairing, PIV security keys used as smart cards, Apps with CryptoTokenKit token extensions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ctkahp](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ctkahp%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ctkahp%3A%20&process=ctkahp) |

## What it does

It runs as two launchd jobs, a logged-in user agent and a root daemon; both offer the service AuthenticationHintsProvider, and the daemon also offers IntermediateKey. Its entitlements also cover FileVault, secure tokens and Platform SSO storage, so it probably takes part in those sign-in paths too.

**History.** Its man page is dated November 2, 2016, and is unchanged in a macOS Mojave copy.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ctkahp"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CryptoTokenKit.framework/ctkahp.bundle/Contents/MacOS/ctkahp`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.9 to 4 MB in up to 2 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Smart card login, authorization and screen unlock would probably fail or lose the card-user link. (inferred)
- With its jobs disabled in a macOS guest, SecurityAgent logged repeated failed lookups of the daemon's service at login. Enabling them did not remove the two-minute login delay. ([reported](https://github.com/tiann/iDroid/issues/2894))

**Supported way to turn it off.** Set allowSmartCard to false in a com.apple.security.smartcard configuration profile, then restart. Apple does not say that this stops the process.

## Why it gets busy

- A smart card or token is inserted or removed. A developer's log on macOS 13 shows it sending an event for a removal. ([reported](https://developer.apple.com/forums/thread/717504))
- A token extension does not answer. One log shows repeated connection attempts for about 34 seconds, then CryptoTokenKit error -7. ([reported](https://developer.apple.com/forums/content/attachment/ed1eb1e3-ef65-42ce-a012-475a2010c469))

## What you can do

- To get more detail on problems, turn on smart card logging: sudo defaults write /Library/Preferences/com.apple.security.smartcard Logging -bool true **Risk:** System-wide change that needs admin rights. Set it back to false when done. ([documented](https://support.apple.com/guide/deployment/dep7b2ede1e3/web))
- If macOS asks to pair at every card or key insertion, turn off the prompt: sudo defaults write /Library/Preferences/com.apple.security.smartcard UserPairing -bool FALSE **Risk:** Users no longer get the pairing prompt. ([documented](https://support.apple.com/guide/deployment/dep7b2ede1e3/web))
- If your own token extension fails, check that its bundle ID is an immediate child of the container app's bundle ID. **Risk:** Affects signing and provisioning. This fixed the extension for two developers, but the thread does not tie it to the ctkahp symptoms. ([reported](https://developer.apple.com/forums/thread/717504))

## What it can reach

- **Entitlements:** 20, among them protected system storage (3), security controls (1), credentials and keys (11). They show what it may do, not what it does.
- **Mach services:** `com.apple.CryptoTokenKit.AuthenticationHintsProvider`, `com.apple.CryptoTokenKit.AuthenticationHintsProvider.agent.libxpc`, `com.apple.CryptoTokenKit.AuthenticationHintsProvider.daemon.libxpc`, `com.apple.CryptoTokenKit.IntermediateKey`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.OpenDirectory`, `com.apple.rootless.storage.ExtensibleSSO`, `com.apple.rootless.volume.Preboot`

**Security controls:** `com.apple.private.endpoint-security.submit.authentication.token`

**Credentials and keys:** `com.apple.keystore.device`, `com.apple.keystore.device.smart-card`, `com.apple.keystore.device.verify`, `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.ExtractCredential`, `com.apple.private.LocalAuthentication.Storage`, `com.apple.private.LocalAuthentication.Storage.PSSO`, `com.apple.private.LocalAuthentication.User`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`, `com.apple.private.securityd.keychain-master-key-extraction`

**Other:** `com.apple.ahp`, `com.apple.application-identifier`, `com.apple.authorization.extract-password`, `com.apple.private.opendirectoryd.securetoken`, `com.apple.security.smartcard`

</details>

## Files

- `/Library/Preferences/com.apple.security.smartcard.plist`: System-wide smart card settings, such as pairing prompt, logging and certificate trust. Not confirmed that this process reads it. ([source](https://support.apple.com/guide/deployment/dep7b2ede1e3/web))
- `/private/etc/SmartcardLogin.plist`: Optional admin file for attribute mapping and the group exempt from enforcement. Not confirmed that this process reads it. ([source](https://support.apple.com/guide/deployment/depfce8de48b/web))

## Management profile keys

- `com.apple.security.smartcard: allowSmartCard`: If false, disables smart cards for logins, authorizations and screen saver unlocking, but not other uses, such as signing email. Needs a restart. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/smartcard.json))
- `com.apple.security.smartcard: UserPairing`: If false, hides the pairing dialog. Existing pairings still work. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/smartcard.json))
- `com.apple.security.smartcard: enforceSmartCard`: If true, users can only log in or authenticate with a smart card. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/smartcard.json))

## launchd jobs

- `com.apple.CryptoTokenKit.ahp.agent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.CryptoTokenKit.ahp.agent.plist`
- `com.apple.CryptoTokenKit.ahp` (daemon): `/System/Library/LaunchDaemons/com.apple.CryptoTokenKit.ahp.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CryptoTokenKit not working on Ventura](https://developer.apple.com/forums/thread/717504) (Apple Developer Forums, 2023): Shows ctkahp logs while a token's certificates go missing, plus a bundle ID fix for a related extension failure.
2. [macOS login screen delayed ~2 minutes on official main beta (0.9-243-g48aa587)](https://github.com/tiann/iDroid/issues/2894) (GitHub, 2026-12-17): For VM builders: tests a slow guest login with these jobs disabled and enabled. The blocking call was not traced.

## Not known yet

- How to tell normal work from a problem
- What it connects to

## Discuss ctkahp

Seen it use too much CPU, or know what is missing here? [Open an issue about ctkahp](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ctkahp%3A%20&process=ctkahp) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ctkahp%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ctkahp.md)
