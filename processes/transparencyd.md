---
name: "transparencyd"
summary: "Checks iMessage public keys your Mac receives against Apple's auditable key log, for identityservicesd and apps such as Messages."
summary_basis: documented
path: "/usr/libexec/transparencyd"
kind: agent
launchd_labels: ["com.apple.transparencyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# transparencyd

Checks iMessage public keys your Mac receives against Apple's auditable key log, for identityservicesd and apps such as Messages.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Messages (iMessage), Contact Key Verification, Apple Account, iCloud Keychain |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about transparencyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22transparencyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=transparencyd%3A%20&process=transparencyd) |

## What it does

Per its man page, it performs automatic verification for key transparency, which underlies iMessage Contact Key Verification; launchd starts it as an agent for the logged-in user. It is not about window transparency or App Tracking Transparency.

**History.** It was already present in macOS 13.5, where a user reported daily crashes in July 2023. Contact Key Verification requires macOS 14.2 or later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.transparencyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/transparencyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.32 s in the first hour after startup |
| Wakeups, idle desktop | 10 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Automatic iMessage key checks would probably stop, so Contact Key Verification could not warn about a wrong key or an unknown device. (inferred)

**Supported way to turn it off.** System Settings \> your name \> Contact Key Verification \> Verification in iMessage switches the feature for all devices on the Apple Account. No source found says that the daemon stops when it is off.

## Why it gets busy

- Messages are sent with Contact Key Verification in use. Apple says the sender's device then checks the recipient's keys with the Key Transparency service, probably through this daemon. ([inferred](https://security.apple.com/blog/imessage-contact-key-verification/))
- Periodic self-checks. Apple says each device periodically queries the identity service for its user's own account information, probably through this daemon. ([inferred](https://security.apple.com/blog/imessage-contact-key-verification/))
- Scheduled maintenance. A network monitor vendor that read the launchd job reports wakes about every 4, 8 and 24 hours, not always with traffic. ([reported](https://bytetally.app/en/process/transparencyd/))

## What you can do

- If System Settings shows a Contact Key Verification Issue alert, check Settings on all your devices and resolve it before any other Apple Account alerts. **Risk:** Low. An alert can also mean an unfamiliar device or an attack, so read the details before you clear it. ([documented](https://support.apple.com/118247))
- If the issue stays, turn Contact Key Verification off on all your devices, then back on. **Risk:** No iMessage key alerts while it is off. Contacts who use the feature can get an alert that you turned it off. ([documented](https://support.apple.com/118247))
- If one device cannot be fixed, sign it out of iMessage or remove it from your Apple Account. **Risk:** No iMessages on that device. ([documented](https://support.apple.com/118247))
- If you no longer have a device with the feature on, sign in at account.apple.com and select Sign-In & Security \> Contact Key Verification \> Reset Contact Key Verification. **Risk:** Contacts who saved your Public Verification Code get an alert and must verify you again. ([documented](https://support.apple.com/118247))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceContacts`, `kTCCServiceLiverpool`.
- **Entitlements:** 51, among them private user data (1), protected system storage (1), credentials and keys (3), Network and iCloud (16). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.aps.transparencyd`, `com.apple.aps.transparencyd-coredata`, `com.apple.transparencyd`.
- **Network:** Apple describes queries to its identity service (IDS) and Key Transparency service, plus an end-to-end encrypted CloudKit container for the user's own key records. The daemon's entitlements also cover CloudKit and Apple push notifications. No published host list was found.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`, `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.event-reporting`, `com.apple.private.ids.key-transparency.cache-clear-request`, `com.apple.private.ids.key-transparency.optin-check`, `com.apple.private.ids.registration`, `com.apple.private.ids.remotecredentials`, `com.apple.private.ids.remoteurlconnection`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.cdp.statemachine`, `com.apple.cdp.telemetry`, `com.apple.cdp.utility`, `com.apple.developer.hardened-process`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ckks`, `com.apple.private.ckks.currentitempointers_read`, `com.apple.private.followup`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.octagon`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.protectedcloudstorage.keysyncing`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.transparency.transparencyd`

</details>

## launchd jobs

- `com.apple.transparencyd` (agent): `/System/Library/LaunchAgents/com.apple.transparencyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [If you get an alert from iMessage Contact Key Verification](https://support.apple.com/118247) (Apple Support): Explains each alert and what to do when verification codes differ. It does not name the daemon.
2. [Advancing iMessage security: iMessage Contact Key Verification](https://security.apple.com/blog/imessage-contact-key-verification/) (Apple Security Research, 2023-10-27): Apple's full design of the key log, device checks and CloudKit records. It does not name the daemon.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss transparencyd

Seen it use too much CPU, or know what is missing here? [Open an issue about transparencyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=transparencyd%3A%20&process=transparencyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22transparencyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/transparencyd.md)
