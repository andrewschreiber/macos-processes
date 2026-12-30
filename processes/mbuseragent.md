---
name: "mbuseragent"
summary: "Helper for Setup Assistant, which sets up a new Mac or user account. It runs as that user and configures the account."
summary_basis: documented
path: "/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbuseragent"
kind: agent
launchd_labels: ["com.apple.mbuseragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mbuseragent

Helper for Setup Assistant, which sets up a new Mac or user account. It runs as that user and configures the account.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Setup Assistant, New user account setup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about mbuseragent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbuseragent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbuseragent%3A%20&process=mbuseragent) |

## What it does

Apple's man page says it is not meant to be invoked directly; a launchd agent job runs it from inside the Setup Assistant app bundle. Its entitlements cover Apple Account, iCloud, Touch ID enrollment, Apple Pay, Siri, Location Services and Lockdown Mode, which suggests it carries out many of the setup choices, but Apple does not list its exact tasks.

**History.** Its man page is dated November 2, 2016, and also appears in a set of macOS Mojave man pages. No source found says when the process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbuseragent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbuseragent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Setup Assistant probably could not apply some or all settings to the new user account. ([inferred](https://unix.com/man-page/mojave/8/mbuseragent/))

## Why it gets busy

- Probably when Setup Assistant is running, such as at the first login to a new account. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`, reminders.
- **Entitlements:** 97, among them private user data (3), protected system storage (3), credentials and keys (7), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.mbuseragent`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.private.security.storage.universalaccess`, `com.apple.rootless.storage.CoreSpeech`

**Credentials and keys:** `com.apple.keystore.device.uuid`, `com.apple.keystore.sik.access`, `com.apple.private.LocalAuthentication.SaveExtractableCredential`, `com.apple.private.LocalAuthentication.Storage`, `com.apple.private.LocalAuthentication.Storage.MacBuddyPassword`, `keychain-access-groups`, `keychain-cloud-circle`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.icloud.findmydeviced.access`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.registration`

**Other:** `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.cdp.followup`, `com.apple.cdp.recovery`, `com.apple.cdp.recoverykey`, `com.apple.cdp.statemachine`, `com.apple.cdp.utility`, `com.apple.cdp.walrus`, `com.apple.developer.notificationcenter-identifiers`, `com.apple.generativeexperiences.availability.internal`, `com.apple.generativeexperiences.availabilityService`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.se`, `com.apple.nfcd.session.trust`, `com.apple.nfcd.singleUser`, `com.apple.passes.add-silently`, `com.apple.payment.all-access`, `com.apple.private.AuthenticationServicesAgent.fileVaultRecoveryKeys`, `com.apple.private.AuthorizationServices`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.accounts.allaccounts`, `com.apple.private.adid`, `com.apple.private.appstored`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assistant.settings`, `com.apple.private.audio.hal.aop-audio.user-access`, `com.apple.private.biometrickit.allow-config`, `com.apple.private.biometrickit.allow-enroll`, `com.apple.private.biometrickit.allow-match`, `com.apple.private.ckks.currentitempointers_read`, `com.apple.private.ckks.currentitempointers_write`, `com.apple.private.ckks.plaintextfields`, `com.apple.private.clouddocs.account-access`, `com.apple.private.corespeech.xpc.remote`, `com.apple.private.game-center`, `com.apple.private.iaaccounts`, `com.apple.private.ind.client`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.lockdownmoded.read-write`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.mbfloagent`, `com.apple.private.notificationcenter-system`, `com.apple.private.notificationcenter.preferences`, `com.apple.private.octagon`, `com.apple.private.octagon.walrus`, `com.apple.private.opendirectoryd.securetoken`, `com.apple.private.persona.read`, `com.apple.private.persona.write`, `com.apple.private.screen-time`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.seserviced.sereservation.client`, `com.apple.private.sessionagent.spi`, `com.apple.private.sharing.unlock-manager`, `com.apple.private.speech.synthesis.custom.voices.allow`, `com.apple.private.storagekitd.destructive`, `com.apple.private.system_installd.connection`, `com.apple.private.usernotifications.settings`, `com.apple.securebackupd.access`, `com.apple.security.application-groups`, `com.apple.security.attestation.access`, `com.apple.security.device.microphone`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.seld.tsmmanager`, `com.apple.seserviced.storage-management`

</details>

## Management profile keys

- `com.apple.SetupAssistant.managed: SkipCloudSetup`: Skips the Apple Account step in Setup Assistant. Apple does not say how it affects this helper. ([source](https://developer.apple.com/documentation/devicemanagement/setupassistant.md))
- `com.apple.SetupAssistant.managed: SkipTouchIDSetup`: Skips the Touch ID step. Apple does not say how it affects this helper. ([source](https://developer.apple.com/documentation/devicemanagement/setupassistant.md))
- `com.apple.SetupAssistant.managed: SkipSiriSetup`: Skips the Siri step. Apple does not say how it affects this helper. ([source](https://developer.apple.com/documentation/devicemanagement/setupassistant.md))

## launchd jobs

- `com.apple.mbuseragent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.mbuseragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mbuseragent(8) man page, macOS Mojave](https://unix.com/man-page/mojave/8/mbuseragent/) (unix.com): Apple's short man page, from the Mojave set.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mbuseragent

Seen it use too much CPU, or know what is missing here? [Open an issue about mbuseragent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbuseragent%3A%20&process=mbuseragent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbuseragent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mbuseragent.md)
