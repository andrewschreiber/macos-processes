---
name: "duetexpertd"
summary: "Predicts which apps and actions you may want next, and feeds suggestions and other personalized macOS features."
summary_basis: documented
path: "/usr/libexec/duetexpertd"
kind: agent
launchd_labels: ["com.apple.duetexpertd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# duetexpertd

Predicts which apps and actions you may want next, and feeds suggestions and other personalized macOS features.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/duetexpertd)

## Why is duetexpertd using so much CPU?

- Scheduled background work, including model training. One analysis on macOS 26.4.1 counted 26 scheduled activities and 7 training tasks in its launchd job. ([picklog.cc](https://www.picklog.cc/blog/what-is-duetexpertd-mac), reported)
- Installing or deleting apps, though one test measured only a tiny CPU cost per registration. ([picklog.cc](https://www.picklog.cc/blog/what-is-duetexpertd-mac), reported)
- Bluetooth, audio, charger, screen unlock, calendar and other device or context changes can wake it. ([trythrum.app](https://trythrum.app/processes/duetexpertd/), reported)
- Some users report heavy CPU use; one blames a macOS 27.0.1 bug triggered by low disk space. ([news.ycombinator.com](https://news.ycombinator.com/item?id=50122133), reported)

**Normal or not?** Expect short bursts of work that end. One analysis says sustained use of one or more full cores is not normal background behavior.

## What you can do

- During a spike, run "sample duetexpertd 10" in Terminal and attach the result to a Feedback Assistant report. **Risk:** Changes nothing; only records evidence and does not stop the CPU use. ([picklog.cc](https://www.picklog.cc/blog/what-is-duetexpertd-mac), reported)
- Quit it in Activity Monitor; macOS restarts it. **Risk:** Basically no ill effect, the article reports, but the spike can return. One macOS 27.3 user says it helps only for a while. ([osxdaily.com](https://osxdaily.com/2026/12/02/duetexpertd-mac-high-cpu-battery-drain-hot-troubleshooting/), reported)
- In Siri settings, allow fewer apps under Suggestions. **Risk:** Those apps' suggestions and content disappear from apps, Search and widgets. No source confirms lower CPU use. ([support.apple.com](https://support.apple.com/guide/mac-help/mchl3fd7fc15), inferred)

## Is duetexpertd a virus?

The genuine duetexpertd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.duetexpertd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/duetexpertd`.

## Can I disable duetexpertd?

- App and action predictions, which it provides to the rest of the system. (inferred)
- Siri Suggestions and Spotlight recommendations weaken or stop while it is suspended. ([github.com](https://github.com/yor-dev/freeze-duetexpertd), reported)
- Probably also personalized notification categorization and suggested actions in Control Center and Settings, judging by its service names. (inferred)

**Supported way to turn it off.** No single switch is known. On macOS 27, Suggestions in Siri settings controls which apps can supply suggestions to apps, Search and widgets.

## What does duetexpertd do?

Apple's man page says only that it "powers personalized system experiences" and has no configuration options. It runs as the logged-in user, and its entitlements cover call history, visited locations, media devices and App Intents, which suggests that it draws on many kinds of activity.

**Starts.** On demand.

**Connected with.** Siri Suggestions, App suggestions in Spotlight, Suggested actions and shortcuts, Notification categorization, Focus.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 14 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 5.1 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`, photos, reminders, `kTCCServiceSiriAccess`.
- **Entitlements:** 152, among them private user data (9), protected system storage (9), credentials and keys (1), kernel and hardware (4), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 28, for example `com.apple.ModeEntityScorer`, `com.apple.duet.appPrediction.inspection`, `com.apple.duet.appPreference.prediction`.

<details><summary>All 152 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.contacts`
- `com.apple.private.healthkit`
- `com.apple.private.photos.service.internal.cloud`
- `com.apple.private.photos.service.librarymanagement`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`

**Protected system storage**

- `com.apple.private.security.storage.DuetExpertCenter`
- `com.apple.private.security.storage.Mail`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.private.security.storage.proactivepredictions`
- `com.apple.rootless.storage.WritingToolsFollowUps`
- `com.apple.rootless.storage.com.apple.MobileAsset.DuetExpertCenterAsset`
- `com.apple.rootless.storage.coreduet_knowledge_store`
- `com.apple.rootless.storage.proactivepredictions`
- `com.apple.rootless.storage.shortcuts`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.iokit.batterydataprecise`
- `com.apple.private.kernel.override-cpumon`
- `com.apple.private.kernel.system-override`

**Network and iCloud**

- `com.apple.private.ids.messaging`

**Other**

- `com.apple.CallHistory.sync.allow`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CoreRoutine.Application`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.CoreRoutine.PeopleDiscovery`
- `com.apple.CoreRoutine.Prediction`
- `com.apple.CoreRoutine.Visit`
- `com.apple.MobileDataTransit.allow`
- `com.apple.ModeEntityScorer`
- `com.apple.Pasteboard.background-access`
- `com.apple.Pasteboard.originating-bundle-id-query`
- `com.apple.Pasteboard.paste-unchecked`
- `com.apple.ProactiveSummarization.feedback`
- `com.apple.SystemConfiguration.SCPreferences-read-access`
- `com.apple.TextUnderstanding.process`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.avfoundation.allow-identifying-output-device-details`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bulletinboard.observer`
- `com.apple.campo-client`
- `com.apple.captive.private`
- `com.apple.captiveagent.privileged`
- `com.apple.cards.all-access`
- `com.apple.chrono.invalidate-timelines`
- `com.apple.chronoservices`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.extension-host.widget-extension`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.duet.expertcenter.consumer`
- `com.apple.duet.expertcenter.expert`
- `com.apple.frontboard.launchapplications`
- `com.apple.generativeexperiences.agentSessionStore`
- `com.apple.geoservices.navd.clientIdentifier`
- `com.apple.geoservices.navd.routehypothesis`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceflow.contextTool`
- `com.apple.intelligenceflow.internal`
- `com.apple.intelligenceflow.toolbox`
- `com.apple.intelligenceflow.uiContext`
- `com.apple.intelligenceplatform.View`
- `com.apple.intents.extension.discovery`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.place_inference`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.managedconfiguration.profiled.get`
- `com.apple.mediaremote.device-info`
- `com.apple.mediaremote.remote-control-discovery`
- `com.apple.private.CallHistory.read`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.associated-domains`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.sync`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.communicationsfilter`
- `com.apple.private.context.service.query-app-content`
- `com.apple.private.corerecents`
- `com.apple.private.coreservices.cangetcurrentactivityinfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.coreservices.lsuseractivityd.bestappsuggestion`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.receiver`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.dmd.policy`
- `com.apple.private.donotdisturb.modeconfiguration.request.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.updates.client-identifiers`
- `com.apple.private.donotdisturb.settings.request.client-identifiers`
- `com.apple.private.donotdisturb.state.request.client-identifiers`
- `com.apple.private.donotdisturb.state.updates.client-identifiers`
- `com.apple.private.email`
- `com.apple.private.familycircle`
- `com.apple.private.generativesearch.client.search`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.metadata.exattrs`
- `com.apple.private.mobiletimerd`
- `com.apple.private.replicator.controller`
- `com.apple.private.sessionkit.listener`
- `com.apple.private.sleepd`
- `com.apple.private.spotlight.search.internal`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.suggestions.events`
- `com.apple.private.suggestions.reminders`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.usernotifications.settings`
- `com.apple.private.xpc.launchd.app-server`
- `com.apple.proactive.AppPrediction.predictions`
- `com.apple.proactive.HomeScreenSuggestion.xpc`
- `com.apple.proactive.ModeAnchorModelSuggestion.xpc`
- `com.apple.proactive.PersonalizationPortrait.Event`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readWrite`
- `com.apple.proactive.PersonalizationPortrait.Topic.readWrite`
- `com.apple.proactive.ProactiveSuggestionClientModel.xpc`
- `com.apple.proactive.eventtracker`
- `com.apple.reminderkit`
- `com.apple.runningboard.assertions.shortcuts`
- `com.apple.runningboard.assertions.siri`
- `com.apple.runningboard.launchprocess`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.system-group-containers`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.shortcuts.stepwise-execution`
- `com.apple.shortcuts.variable-injection`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.watchlist.private`
- `com.apple.wifi.manager-access`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/DuetExpertCenter`: Its data folder. In one test, du failed there with "Operation not permitted". ([source](https://www.picklog.cc/blog/what-is-duetexpertd-mac))
- `/System/Library/LaunchAgents/com.apple.duetexpertd.plist`: The launchd job, with the events and schedules that wake it. ([source](https://www.picklog.cc/blog/what-is-duetexpertd-mac))

## launchd jobs

- `com.apple.duetexpertd` (agent): `/System/Library/LaunchAgents/com.apple.duetexpertd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [What Is duetexpertd on Mac? 91 Wake-Up Triggers, 0.06% CPU](https://www.picklog.cc/blog/what-is-duetexpertd-mac) (picklog.cc, 2026-10-20): Lists launchd triggers and measures CPU time over 22 days and log output over 23 hours on a Mac mini.
2. [duetexpertd on Mac Using High CPU & Draining Battery? Here's How to Fix It](https://osxdaily.com/2026/12/02/duetexpertd-mac-high-cpu-battery-drain-hot-troubleshooting/) (OS X Daily, 2026-12-02): Shows how to quit it in Activity Monitor. A reader comment describes the problem on macOS 27.3.
3. [duetexpertd on Mac: What It Is and Why CPU Is High](https://trythrum.app/processes/duetexpertd/) (Thrum, 2026-11-19): Explains the launchd job and how to ask launchd why it started. The site sells a Mac monitoring app.
4. [Hacker News comments on duetexpertd CPU use](https://news.ycombinator.com/item?id=50122133) (Hacker News, 2026): Users describe heavy CPU use and discuss what priority such work should have.

## What is missing

Result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about duetexpertd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=duetexpertd%3A%20&process=duetexpertd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22duetexpertd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
