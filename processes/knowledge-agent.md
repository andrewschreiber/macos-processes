---
name: "knowledge-agent"
summary: "Probably manages the user's device and app activity for Apple's CoreDuet framework, and helps suggest people for FaceTime, Calendar and Reminders."
summary_basis: inferred
path: "/usr/libexec/knowledge-agent"
kind: agent
launchd_labels: ["com.apple.knowledge-agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# knowledge-agent

Probably manages the user's device and app activity for Apple's CoreDuet framework, and helps suggest people for FaceTime, Calendar and Reminders.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/knowledge-agent)

## Is knowledge-agent a virus?

The genuine knowledge-agent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.knowledge-agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/knowledge-agent`.

## Can I disable knowledge-agent?

- Suggestions of people for FaceTime, calendar events and reminders would probably be missing or out of date. (inferred)

## What does knowledge-agent do?

This launchd agent starts at load, links the CoreDuetSync and PeopleSuggester frameworks, and holds entitlements for contacts, Screen Time, Biome and the CoreDuet knowledge store. No Apple description was found, so its exact duties are inferred from these facts and its Mach services.

**Starts.** At login.

**Connected with.** FaceTime suggestions, Calendar suggestions, Reminders suggestions, Suggested people.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.2 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.31 s in the first hour after startup |
| Wakeups, idle desktop | 7 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`, reminders.
- **Entitlements:** 40, among them private user data (3), protected system storage (3), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.coreduet.knowledge.sync.push`, `com.apple.coreduetd.knowledge.user`, `com.apple.coreduetd.people.user`.
- **Network:** Entitlements for Apple push notifications, CloudKit (iCloud) and CompanionLink, plus a sync push service, suggest it syncs activity data between a user's devices. No source confirms its actual connections.

<details><summary>All 40 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.SiriInference`
- `com.apple.private.security.storage.SiriVocabulary`
- `com.apple.rootless.storage.coreduet_knowledge_store`

**Network and iCloud**

- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemService`

**Other**

- `com.apple.CompanionLink`
- `com.apple.Contacts.database-allow`
- `com.apple.application-identifier`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.imdpersistence.IMDPersistenceAgent-GroupMetadata`
- `com.apple.intelligenceplatform.View`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.pruner`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.writer`
- `com.apple.private.communicationsfilter`
- `com.apple.private.dark-wake-push`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.memorystatus`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.proactive.PersonalizationPortrait.Contact`
- `com.apple.proactive.ProactiveSuggestionClientModel.xpc`
- `com.apple.proactive.eventtracker`
- `com.apple.remindd`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.trial.client`

</details>

## Files

- `~/Library/Application Support/Knowledge/knowledgeC.db`: User activity database, described for macOS 10.13. The link to this process is inferred from the CoreDuet entitlements, not named in the source. ([source](https://mac4n6.com/blog/tag/usage))

## launchd jobs

- `com.apple.knowledge-agent` (agent): `/System/Library/LaunchAgents/com.apple.knowledge-agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [System report: services are taking up all the memory](https://gist.github.com/trebolcinco/bb55b6dfe7261091a04d1edccdfb768d) (GitHub Gist, 2023-06-19): One user's macOS 13.4 system report with repeated high CPU events for this process, without cause or fix.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about knowledge-agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=knowledge-agent%3A%20&process=knowledge-agent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22knowledge-agent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
