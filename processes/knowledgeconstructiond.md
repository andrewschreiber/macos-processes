---
name: "knowledgeconstructiond"
summary: "Analyzes content on your Mac to help build a private knowledge graph of facts about the device and its user."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/IntelligencePlatformCore.framework/Versions/A/knowledgeconstructiond"
kind: agent
launchd_labels: ["com.apple.knowledgeconstructiond"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# knowledgeconstructiond

Analyzes content on your Mac to help build a private knowledge graph of facts about the device and its user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri Suggestions, Contacts, Photos, Calendar, Family Sharing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about knowledgeconstructiond](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22knowledgeconstructiond%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=knowledgeconstructiond%3A%20&process=knowledgeconstructiond) |

## What it does

Apple's man page says it does some of the heavy processing for intelligenceplatformd, through which other parts of the system can query the graph. It runs as an agent for the logged-in user, with entitlements covering data such as contacts, calendar suggestions, photos, visited locations, HomeKit, Wallet and the Medical ID.

**History.** Researchers say it has shipped on every Mac since macOS 13 Ventura (2022). The man page is dated June 6, 2022. A published analysis of its data in October 2026 brought it wider attention.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.knowledgeconstructiond"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IntelligencePlatformCore.framework/Versions/A/knowledgeconstructiond`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 14 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.72 s in the first hour after startup |
| Wakeups, idle desktop | 4 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the graph stops updating, so system features that query it would use old or missing data. No source lists these features. (inferred)

## Why it gets busy

- It is processing on-device content for the knowledge graph. (documented)
- MacRumors users reported 100% CPU use, even on Macs with Siri off; the cause was not established. ([reported](https://dev.to/alanwest/turning-off-apple-intelligence-wont-stop-your-mac-guessing-whos-family-adb))
- One user with a 2017 iMac on Ventura reported about 120 GB of memory use, in a thread that spells it knowledgeconstructd. ([reported](https://forums.macrumors.com/threads/process-name-knowledgeconstructd-is-taking-too-much-memory.2383770/), not rechecked)

## What you can do

- In System Settings \> Apple Intelligence & Siri \> About Siri, Dictation & Privacy, turn off "Learn from this application" for apps such as Messages, Mail, Photos and Contacts. **Risk:** Siri learns less from those apps. May reduce the input, but not shown to stop the process or erase existing data. ([reported](https://dev.to/alanwest/turning-off-apple-intelligence-wont-stop-your-mac-guessing-whos-family-adb))
- Turn off Siri. One user with very high memory use said this reduced the memory drain. **Risk:** You lose Siri, and it may not help: other users still saw high CPU use. ([reported](https://forums.macrumors.com/threads/process-name-knowledgeconstructd-is-taking-too-much-memory.2383770/), not rechecked)
- Quit it in Activity Monitor for temporary relief; it reportedly returns on its next scheduled run. **Risk:** Interrupts the current analysis; high use may return. ([reported](https://dev.to/alanwest/turning-off-apple-intelligence-wont-stop-your-mac-guessing-whos-family-adb))

## What it can reach

- **Entitlements:** 68, among them private user data (6), protected system storage (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.intelligenceplatform.KnowledgeConstruction`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.contacts`, `com.apple.private.healthkit.medicaliddata`, `com.apple.private.photos.XPCStoreOptIn`, `com.apple.private.tcc.allow.overridable`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.IntelligencePlatform`, `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.rootless.storage.coreduet_knowledge_store`, `com.apple.rootless.storage.remotemanagementd`

**Other:** `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.CoreRoutine.Visit`, `com.apple.NPKCompanionAgent.client`, `com.apple.aned.private.ANEAccess.allow`, `com.apple.application-identifier`, `com.apple.cards.all-access`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coreduetd.people`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.healthkit`, `com.apple.developer.homekit`, `com.apple.duet.activityscheduler.allow`, `com.apple.intelligenceplatform.AssetRegistry`, `com.apple.intelligenceplatform.Coordination`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.EventLog`, `com.apple.intelligenceplatform.Internal`, `com.apple.mediaanalysisd.client`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.passd.library`, `com.apple.passd.payment`, `com.apple.payment.all-access`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assetsd.xpcstore_restricted.access`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.receiver`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.familycircle`, `com.apple.private.homekit`, `com.apple.private.homekit.person-manager`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.inference-engine.services`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.mediaanalysisd.datamanagement.vuindex`, `com.apple.private.photoanalysisd.access`, `com.apple.private.suggestions.contacts`, `com.apple.private.suggestions.events`, `com.apple.private.usage-tracking`, `com.apple.proactive.PersonalizationPortrait.Contact`, `com.apple.proactive.PersonalizationPortrait.Location.readOnly`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`, `com.apple.proactive.eventtracker`, `com.apple.proactive.sports.xpc`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-groups`, `com.apple.trial.client`, `platform-application`

</details>

## Files

- `~/Library/IntelligencePlatform`: Working folder shared with intelligenceplatformd. Researchers counted 51 unencrypted SQLite databases on macOS 26.6.2. Reading it requires Full Disk Access. ([source](https://8rank.ai/game/apple-intelligence-personal-knowledge-graph))
- `~/Library/IntelligencePlatform/graph.db`: Main store of the knowledge graph, with a table for expired facts. ([source](https://8rank.ai/game/apple-intelligence-personal-knowledge-graph))
- `~/Library/IntelligencePlatform/entityTagging.db`: Scores for how people may be related to you, such as family, mother or coworker. ([source](https://8rank.ai/game/apple-intelligence-personal-knowledge-graph))

## launchd jobs

- `com.apple.knowledgeconstructiond` (agent): `/System/Library/LaunchAgents/com.apple.knowledgeconstructiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Anatomy of Apple's Personal Knowledge Graph](https://8rank.ai/game/apple-intelligence-personal-knowledge-graph) (Eighth Rank, 2026-10-28): Original research on the graph's databases, data sources and family scoring.
2. [Turning Off Apple Intelligence Won't Stop Your Mac Guessing Who's Family](https://dev.to/alanwest/turning-off-apple-intelligence-wont-stop-your-mac-guessing-whos-family-adb) (DEV Community, 2026-11-09): Compares ways people try to stop or limit the process, and their limits.
3. [Mac Knowledge Graph Has No Off Switch](https://www.hitechedge.com/mac-knowledge-graph-no-off-switch/) (HiTechEdge, 2026-11-08): Explains which privacy settings limit the graph's exposure and what Apple does not document.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss knowledgeconstructiond

Seen it use too much CPU, or know what is missing here? [Open an issue about knowledgeconstructiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=knowledgeconstructiond%3A%20&process=knowledgeconstructiond) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22knowledgeconstructiond%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/knowledgeconstructiond.md)
