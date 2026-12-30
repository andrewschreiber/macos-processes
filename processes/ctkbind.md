---
name: "ctkbind"
summary: "Pairs a smart card with a Mac user account by linking the user to a public key on the card, for login."
summary_basis: documented
path: "/System/Library/Frameworks/CryptoTokenKit.framework/ctkbind.app/Contents/MacOS/ctkbind"
kind: agent
launchd_labels: ["com.apple.ctkbind"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ctkbind

Pairs a smart card with a Mac user account by linking the user to a public key on the card, for login.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Smart card login, SmartCard Pairing dialog, PIV cards and security keys used as smart cards, Login keychain unlock with a smart card |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ctkbind](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ctkbind%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ctkbind%3A%20&process=ctkbind) |

## What it does

ctkbind is an app inside Apple's CryptoTokenKit framework. A launchd agent runs it as the logged-in user. Apple's manual page says it should not be run directly; sc\_auth is the command line tool for managing pairings. Its entitlements cover smart card access and keychain master key extraction, which fits pairing, because pairing also sets the login keychain to unlock with the card.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ctkbind"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CryptoTokenKit.framework/ctkbind.app/Contents/MacOS/ctkbind`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the dialog offering to pair a newly inserted smart card with the local account. (inferred)

**Supported way to turn it off.** To turn off the pairing dialog but keep existing pairings: sudo defaults write /Library/Preferences/com.apple.security.smartcard UserPairing -bool NO.

## Why it gets busy

- Probably when a smart card with unpaired identities is inserted and macOS offers to pair it. ([inferred](https://keith.github.io/xcode-man-pages/sc_auth.8.html))

## What you can do

- If the pairing dialog never appears, run "sc\_auth pairing\_ui -s status" in Terminal. If disabled, run "sc\_auth pairing\_ui -s enable" and reinsert the card. **Risk:** macOS will again offer to pair unpaired cards. ([reported](https://ludovicrousseau.blogspot.com/2018/09/smart-card-integration-in-macos-sierra.html))
- With the card inserted, run "sc\_auth pairing\_ui -f" to force the pairing dialog to appear. **Risk:** Completing the dialog pairs the card and changes how the login keychain can be unlocked. ([documented](https://keith.github.io/xcode-man-pages/sc_auth.8.html))
- If the dialog still does not appear, an administrator can pair by command: "sudo sc\_auth pair -u USER -h HASH", using the hash of the card's authentication key. **Risk:** Links the card's key to the named account; a card with new certificates must be paired again. ([reported](https://idmanagement.gov/implement/scl-macos))

## What it can reach

- **Entitlements:** 5, among them credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.ctkbind-notification`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.device.smart-card`, `com.apple.private.securityd.keychain-master-key-extraction`

**Other:** `com.apple.ahp`, `com.apple.authorization.extract-password`, `com.apple.security.smartcard`

</details>

## Files

- `/Library/Preferences/com.apple.security.smartcard.plist`: System-wide smart card preferences, including the UserPairing key. ([source](https://support.apple.com/guide/deployment/depc705651a9/web))

## Management profile keys

- `com.apple.security.smartcard: UserPairing`: If false, users do not get the pairing dialog, but existing pairings still work. Default: true. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.smartcard.yaml))
- `com.apple.security.smartcard: oneCardPerUser`: If true, a user can pair with only one smart card, but existing pairings are still allowed. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.smartcard.yaml))
- `com.apple.security.smartcard: allowSmartCard`: If false, smart cards cannot be used for login, authorization or screen saver unlock, only for other uses. Needs a restart. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.smartcard.yaml))

## launchd jobs

- `com.apple.ctkbind` (agent): `/System/Library/LaunchAgents/com.apple.ctkbind.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Smart card integration in macOS Sierra: CryptoTokenKit plugin](https://ludovicrousseau.blogspot.com/2018/09/smart-card-integration-in-macos-sierra.html) (Ludovic Rousseau's blog, 2018-09-12): Shows the pairing dialog and how to restore it after choosing Do not show again. Does not name ctkbind.
2. [Smart card logon for macOS](https://idmanagement.gov/implement/scl-macos) (IDManagement.gov): US government guide to pairing PIV cards, with a manual command if no prompt appears.
3. [sc\_auth(8)](https://keith.github.io/xcode-man-pages/sc_auth.8.html) (keith.github.io): Manual page for sc\_auth, which lists, adds and removes pairings and controls the pairing dialog.
4. [Apple deployment guide: smart card use on Mac](https://support.apple.com/guide/deployment/depc705651a9/web) (Apple Support): Apple's steps for pairing a card with a local account, and for the alternative without pairing.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss ctkbind

Seen it use too much CPU, or know what is missing here? [Open an issue about ctkbind](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ctkbind%3A%20&process=ctkbind) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ctkbind%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ctkbind.md)
