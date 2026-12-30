---
name: "erasecontentsettingshelperd"
summary: "Probably the privileged helper for Erase All Content and Settings, which wipes user data, settings and apps but keeps macOS."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/DeauthorizationKit.framework/Versions/A/Resources/erasecontentsettingshelperd"
kind: daemon
launchd_labels: ["com.apple.erasecontentsettingshelperd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# erasecontentsettingshelperd

Probably the privileged helper for Erase All Content and Settings, which wipes user data, settings and apps but keeps macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Erase All Content and Settings, System Settings \> General \> Transfer or Reset |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about erasecontentsettingshelperd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22erasecontentsettingshelperd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=erasecontentsettingshelperd%3A%20&process=erasecontentsettingshelperd) |

## What it does

This root launchd daemon in Apple's private DeauthorizationKit framework has entitlements for FileVault keys, boot policy, NVRAM, software update, payment cards and the NFC secure element. That fits preparing a Mac for an erase, but no Apple page found describes the process or its exact steps.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.erasecontentsettingshelperd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DeauthorizationKit.framework/Versions/A/Resources/erasecontentsettingshelperd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Erase All Content and Settings would probably fail or be unavailable. (inferred)

## Why it gets busy

- Probably when someone starts Erase All Content and Settings. (inferred)

## What it can reach

- **Entitlements:** 21, among them protected system storage (3), security controls (1), credentials and keys (5), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.erasecontentsettingshelperd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.critical`, `com.apple.rootless.install`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.keystore.stash.access`, `com.apple.private.LocalAuthentication.ContextData.ExtendedMaxAge`, `com.apple.private.LocalAuthentication.ExtractCredential`, `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`

**Other:** `com.apple.cards.all-access`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.se`, `com.apple.private.AuthorizationServices`, `com.apple.private.CoreAnalytics.ManagementCommands.allow`, `com.apple.private.CoreAnalytics.RolloverEvents.allow`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.osanalytics.SubmitLogs.allow`, `com.apple.private.securityd.stash`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Management profile keys

- `allowEraseContentAndSettings (com.apple.applicationaccess)`: If false, disables Erase All Content and Settings in the Reset UI. Available since macOS 12.0; Apple does not mention this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.erasecontentsettingshelperd` (daemon): `/System/Library/LaunchDaemons/com.apple.erasecontentsettingshelperd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss erasecontentsettingshelperd

Seen it use too much CPU, or know what is missing here? [Open an issue about erasecontentsettingshelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=erasecontentsettingshelperd%3A%20&process=erasecontentsettingshelperd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22erasecontentsettingshelperd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/erasecontentsettingshelperd.md)
