---
name: "gamed"
summary: "Runs Game Center sign-in, profiles, friends, achievements, leaderboards, invitations and multiplayer matchmaking for games that use Apple's GameKit."
summary_basis: reported
path: "/usr/libexec/gamed"
kind: agent
launchd_labels: ["com.apple.gamed"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# gamed

Runs Game Center sign-in, profiles, friends, achievements, leaderboards, invitations and multiplayer matchmaking for games that use Apple's GameKit.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/gamed)

## Why it gets busy

- Signing in or verifying the account. ([bytetally.app](https://bytetally.app/en/process/gamed/), reported)
- Opening profiles or friend lists, and reading or submitting scores and achievements. ([bytetally.app](https://bytetally.app/en/process/gamed/), reported)
- Handling challenges and invitations, matchmaking and joining multiplayer sessions. ([bytetally.app](https://bytetally.app/en/process/gamed/), reported)
- Repeated outgoing connection attempts, reported by Little Snitch users on OS X Mavericks. This is an old report. ([discussions.apple.com](https://web.archive.org/web/20261116205332/https://discussions.apple.com/thread/5497151), reported, not rechecked)

**Normal or not?** It launches on demand, even when no game is open. One network monitoring site notes that no normal traffic range has been published.

## What you can do

- If you do not use Game Center, open System Settings, click Game Center in the sidebar (you may need to scroll down), then click Sign Out. **Risk:** Signs you out until you sign in again. Apple's page does not say which features stop working. ([support.apple.com](https://support.apple.com/guide/games/mchle962c097/mac), documented)
- To stay signed in without nearby invitations, turn off Nearby Players in System Settings \> Game Center. **Risk:** Nearby players in the same game cannot invite you over Wi-Fi or Bluetooth. No source shows that this lowers the load. ([support.apple.com](https://support.apple.com/guide/games/mchle962c097/mac), documented)

## Is gamed a virus?

The genuine gamed is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.gamed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/gamed`.

## Can I disable gamed?

- Blocking its connections in a firewall can break Game Center authentication, sync, notifications, invitations and matchmaking. ([bytetally.app](https://bytetally.app/en/process/gamed/), reported)
- Games that rely on Game Center probably cannot sign the player in or record achievements and scores. (inferred)

**Supported way to turn it off.** System Settings \> Game Center \> Sign Out

## What does gamed do?

This launchd agent runs as the logged-in user and offers the service com.apple.gamed, plus Mach services for Apple push and Game Center notifications. Its entitlements cover iCloud, Apple Account and contacts access.

**Starts.** On demand.

**Connected with.** Game Center, Apple Games app, Games that use GameKit, Game Center friends and invitations, Achievements and leaderboards.

**History.** Users already asked about it in OS X Mavericks, when it was part of GameKit.framework. On macOS 27.3 it is at /usr/libexec/gamed.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27. In 13, 14 at `/System/Library/PrivateFrameworks/GameCenterFoundation.framework/Versions/A/gamed`
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceGameCenterFriends`, `kTCCServiceLiverpool`, iCloud files.
- **Entitlements:** 63, among them private user data (6), protected system storage (1), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.gamed.CK`, `com.apple.gamed`, `com.apple.gamed.aps`, `com.apple.gamed.apsdev`, `com.apple.usernotifications.delegate.com.apple.gamecenter`.
- **Network:** Reported to connect to Apple's Game Center and GameKit servers, Apple Account authentication and the Apple Push Notification service. Some traffic may appear under apsd or nsurlsessiond. The source says Apple has not published a complete host list.

<details><summary>All 63 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow-prompting`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.coreduet_knowledge_store`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-database-environment`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.registration`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`
- `com.apple.security.network.server`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `NSBonjourServices`
- `adi-client`
- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.people`
- `com.apple.datadetectors.source-write.user`
- `com.apple.developer.hardened-process`
- `com.apple.developer.notificationcenter-identifiers`
- `com.apple.developer.usernotifications.time-sensitive`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.gamepolicyd.app.privileged`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applemediaservices`
- `com.apple.private.appstorecomponents`
- `com.apple.private.appstored`
- `com.apple.private.biome.writer`
- `com.apple.private.commerce`
- `com.apple.private.commercekit.appstore`
- `com.apple.private.corerecents`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.imcore.imagent`
- `com.apple.private.imcore.imdpersistence.database-access`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.imcore.imtranscoderservice`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-subpath.read-write`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.lockdownmode.read`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.symptom_analytics.query`

</details>

## Management profile keys

- `allowGameCenter`: In com.apple.applicationaccess, false disables Game Center. macOS 10.13 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowMultiplayerGaming`: In com.apple.applicationaccess, false prohibits multiplayer gaming. macOS 10.13 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowAddingGameCenterFriends`: In com.apple.applicationaccess, false prohibits adding Game Center friends. macOS 10.13 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.gamed` (agent): `/System/Library/LaunchAgents/com.apple.gamed.plist`

## Security history

- [CVE-2026-132445](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to access sensitive user data. Apple names the component Game Center, not this process.
- [CVE-2026-132441](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to access sensitive user data. Apple names the component Game Center, not this process.
- [CVE-2021-30895](https://support.apple.com/103236), fixed in macOS Monterey 12.0.1: A malicious application may be able to access information about a user's contacts. Apple names the component Game Center, not this process.
- [CVE-2021-30896](https://support.apple.com/103236), fixed in macOS Monterey 12.0.1: A malicious application may be able to read user's gameplay data. Apple names the component Game Center, not this process.

## Discussion elsewhere

1. [Apple patches zero-day flaw in iOS 15, but without crediting outspoken researcher](https://9to5mac.com/2021/10/13/apple-patches-zero-day-flaw-in-ios-15/) (9to5mac.com, 2021-10-13): Background on the 2021 gamed flaw and its disclosure, covering iOS, not macOS.
2. [gamed on Mac: Network Use and Game Center](https://bytetally.app/en/process/gamed/) (bytetally.app, 2026-08-08): A network monitor maker's list of reasons for the traffic and how to measure it.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about gamed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gamed%3A%20&process=gamed) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gamed%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
