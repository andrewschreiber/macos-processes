---
name: "asktod"
summary: "Background agent for Apple's Ask To feature, which lets a user under parental controls ask a parent for an exception."
summary_basis: reported
path: "/usr/libexec/asktod"
kind: agent
launchd_labels: ["com.apple.asktod"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# asktod

Background agent for Apple's Ask To feature, which lets a user under parental controls ask a parent for an exception.

macOS 14, 15, 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/asktod)

## Is asktod a virus?

The genuine asktod is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.asktod"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/asktod`.

## Can I disable asktod?

- Probably a child's requests for an exception, and the parent's answers, would not be handled on this Mac. ([raw.githubusercontent.com](https://raw.githubusercontent.com/mroi/apple-internals/main/internals.tsv), inferred)

## What does asktod do?

The Apple Internals glossary lists com.apple.asktod with AskTo.framework, and it runs as a launchd agent for the logged-in user. Entitlements for Family Sharing data, Screen Time requests, IDS and inserting messages into Messages suggest it carries requests and answers between a child's and a parent's devices, but no Apple page found describes the process.

**Starts.** On demand.

**Connected with.** Screen Time, Family Sharing, Messages.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`.
- **Entitlements:** 46, among them private user data (2), protected system storage (1), credentials and keys (3), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.asktod`, `com.apple.private.alloy.askto-idswake`, `com.apple.usernotifications.delegate.com.apple.asktod`.
- **Network:** Probably Apple's IDS messaging service, to exchange family requests and answers, inferred from its network client and IDS entitlements; no source found lists its actual connections.

<details><summary>All 46 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys**

- `com.apple.keystore.absinthe`
- `com.apple.keystore.sik.access`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.registration`
- `com.apple.security.network.client`

**Other**

- `adi-client`
- `com.apple.ams.bag`
- `com.apple.askto.extension.host`
- `com.apple.asktod.responseBroadcasting`
- `com.apple.developer.hardened-process`
- `com.apple.family.ageRange`
- `com.apple.frontboard.launchapplications`
- `com.apple.imagent`
- `com.apple.itunesstored.private`
- `com.apple.people.legacy.service.extension`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appleevents.allowedtosend`
- `com.apple.private.applemediaservices`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.imcore.insert-messages`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.people`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screentime-ask`
- `com.apple.private.security.daemon-container`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.runningboard.process-state`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.ts.daemon-container`
- `com.apple.store.ams.bag`
- `fairplay-client`

</details>

## launchd jobs

- `com.apple.asktod` (agent): `/System/Library/LaunchAgents/com.apple.asktod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about asktod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=asktod%3A%20&process=asktod) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22asktod%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
