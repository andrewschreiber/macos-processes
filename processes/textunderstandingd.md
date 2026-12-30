---
name: "textunderstandingd"
summary: "Runs Text Understanding, which processes the content of documents; Apple's man page says only that much."
summary_basis: documented
path: "/usr/libexec/textunderstandingd"
kind: agent
launchd_labels: ["com.apple.textunderstandingd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# textunderstandingd

Runs Text Understanding, which processes the content of documents; Apple's man page says only that much.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Intelligence, Smart Reply, Spotlight, Mail, Messages |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about textunderstandingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22textunderstandingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=textunderstandingd%3A%20&process=textunderstandingd) |

## What it does

This launchd agent runs as the logged-in user and registers services for document understanding, document updates, Smart Replies inference and Spotlight index updates. Its entitlements cover Mail and Messages storage, calendars and Apple's on-device model services, which suggests that it reads personal text to feed suggestions, but Apple does not describe those details.

**History.** Its man page is dated October 8, 2024.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.textunderstandingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/textunderstandingd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Smart Reply suggestions, though no source found confirms it. (inferred)

## Why it gets busy

- Probably new or changed Spotlight index items, as its launchd job registers a direct and a scheduled Spotlight receiver. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars, photos.
- **Entitlements:** 62, among them private user data (3), protected system storage (6), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.TextUnderstanding.DocumentUnderstandingHarvesting`, `com.apple.TextUnderstanding.DocumentUpdateHandler`, `com.apple.TextUnderstanding.SmartReplies.Inference`.
- **Network:** Its entitlements cover outgoing connections and Private Cloud Compute rate limits, but no source found shows which servers it contacts or what it sends.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.calendars`

**Protected system storage:** `com.apple.private.security.storage.Mail`, `com.apple.private.security.storage.Messages`, `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.Suggestions`, `com.apple.private.security.storage.TextUnderstanding`, `com.apple.rootless.storage.shortcuts`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.Archetype.personalContext`, `com.apple.PerfPowerServices.data-donation`, `com.apple.TapToRadarKit.service-access`, `com.apple.application-identifier`, `com.apple.appprotectiond.guard.access`, `com.apple.appprotectiond.read.access`, `com.apple.corespotlight.privateindex.unsandboxed`, `com.apple.fileprovider.acl-read`, `com.apple.fileprovider.acl-write`, `com.apple.fileprovider.enumerate`, `com.apple.fileprovider.extension-host`, `com.apple.fileprovider.fetch-url`, `com.apple.finance.private`, `com.apple.frontboard.launchapplications`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.View`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.managedconfiguration.profiled-access`, `com.apple.mediaanalysisd.analysis`, `com.apple.mediaanalysisd.client`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assetsd.xpcstore_restricted.access`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.email`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.reversetemplated`, `com.apple.private.security.restricted-application-groups`, `com.apple.privatecloudcompute.knownRateLimits`, `com.apple.proactive.PersonalizationPortrait.TextUnderstanding`, `com.apple.proactive.eventtracker`, `com.apple.proactive.experiments.responses`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.security.application-groups`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.ts.geoservices`, `com.apple.trial.client`, `com.apple.webkit-client`, `platform-application`

</details>

## launchd jobs

- `com.apple.textunderstandingd` (agent): `/System/Library/LaunchAgents/com.apple.textunderstandingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What is /usr/libexec/textunderstandingd on macOS?](https://web.archive.org/web/20261120124226/https://discussions.apple.com/thread/256035512) (Apple Community, 2025, archived copy): A user asks about its memory use, about 148 MB, on macOS 15.4. Replies link it to Apple Intelligence.
2. [Joe on X: turning off Siri and Apple Intelligence on macOS 27](https://x.com/J0EBKK/status/2124057810551906464) (X): One user saw it in Activity Monitor after updating to macOS 27.
3. [textunderstandingd(8)](https://manp.gs/mac/8/textunderstandingd) (manp.gs, 2024-10-08): Web copy of the man page, the only Apple description found.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss textunderstandingd

Seen it use too much CPU, or know what is missing here? [Open an issue about textunderstandingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=textunderstandingd%3A%20&process=textunderstandingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22textunderstandingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/textunderstandingd.md)
