---
name: "generativeexperiencesd"
summary: "Powers Apple Intelligence features such as summaries and text composition. Researchers found it receives every app's Apple Intelligence requests first."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/GenerativeExperiencesRuntime.framework/Versions/A/generativeexperiencesd"
kind: agent
launchd_labels: ["com.apple.generativeexperiencesd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# generativeexperiencesd

Powers Apple Intelligence features such as summaries and text composition. Researchers found it receives every app's Apple Intelligence requests first.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/generativeexperiencesd)

## Why is generativeexperiencesd using so much CPU?

- An app sends an Apple Intelligence request, which the daemon first tries to handle with local models. ([arxiv.org](https://arxiv.org/html/2605.24239), reported)

## What you can do

- If Siri AI (com.apple.campo) shows constant high CPU on macOS 27, check whether a debloat script disabled this agent. Re-enable it with: launchctl enable gui/$(id -u)/com.apple.generativeexperiencesd. Then start it and restart Siri AI. **Risk:** Undoes the script's change. Disabling com.apple.GenerativeFunctions.agentstored causes the same loop, so check that too. ([github.com](https://github.com/OleksandrKrupko/mac-os-debloat/issues/31), reported)

## Is generativeexperiencesd a virus?

The genuine generativeexperiencesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.GenerativeFunctions.generativeexperiencesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/GenerativeExperiencesRuntime.framework/Versions/A/generativeexperiencesd`.

## Can I disable generativeexperiencesd?

- On macOS 27, Siri AI can retry the missing service in a tight loop: one test measured about 117% CPU with this agent and agentstored disabled, 0% with both enabled. ([github.com](https://github.com/OleksandrKrupko/mac-os-debloat/pull/32), reported)
- Summaries and text composition would probably fail, as the man page says this daemon powers them. (inferred)

**Supported way to turn it off.** On macOS 27: System Settings \> Screen Time \> Content & Privacy \> Intelligence & Siri, then turn off Apple Intelligence. This blocks Writing Tools, Image Creation and Intelligence Extensions; no source confirms that it stops the process.

## What does generativeexperiencesd do?

It runs as an agent for the logged-in user, with entitlements for model inference and the model catalog. Its launchd job also registers services for feature availability, external AI providers and their credentials.

**Starts.** On demand.

**Connected with.** Apple Intelligence, Writing Tools, Summaries, Siri AI, External AI providers (extensions).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.96 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, photos.
- **Entitlements:** 74, among them private user data (8), protected system storage (6), credentials and keys (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** 16, for example `com.apple.aiml.rapidresourcedelivery`, `com.apple.generativeagentstransportd.transport`, `com.apple.generativeexperiences.ExternalPartnerCredentialStorage`.
- **Network:** Researchers found that it passes requests local models cannot handle to privatecloudcomputed, which manages the exchange with Apple's Private Cloud Compute. No source found lists the hosts it contacts itself.

<details><summary>All 74 entitlements</summary>

**Private user data**

- `com.apple.private.photos.allowassetexpunge`
- `com.apple.private.photos.allowlibraryupgrade`
- `com.apple.private.photos.service.librarymanagement`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage**

- `com.apple.private.security.storage.AppleIntelligencePlatform`
- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.shortcuts`
- `com.apple.rootless.storage.triald`

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.private.device-configuration.effective-configuration-ids.read`
- `com.apple.security.network.client`

**Other**

- `com.apple.PerfPowerServices.data-donation`
- `com.apple.RegulatoryDomain.montara`
- `com.apple.TextUnderstanding.SmartReplies.Inference`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.appleintelligencereporting.processing`
- `com.apple.application-identifier`
- `com.apple.assistant.settings`
- `com.apple.dock.add-item`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.generativeexperiences.generativeexperiencessession`
- `com.apple.generativeexperiencesd.externalProviders`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceplatform.EntityResolution`
- `com.apple.intelligenceplatform.Knosis`
- `com.apple.intelligenceplatform.View`
- `com.apple.intelligenceplatform.knosis.indexes.read-only`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.forceAssetVersionSwitch`
- `com.apple.modelmanager.inference`
- `com.apple.modelmanager.query`
- `com.apple.photos.bourgeoisie`
- `com.apple.private.GenerativeAgentsTransport.runtime`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applemediaservices`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assistant.settings`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.corespotlight.skgupdater`
- `com.apple.private.familycircle`
- `com.apple.private.followup`
- `com.apple.private.generativesearch.client.search`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.launchservices.canmodifypreferences`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.replicator.dataProvider`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.proactive.eventtracker`
- `com.apple.proactive.input.suggester`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.shortcuts.stepwise-execution`
- `com.apple.shortcuts.variable-injection`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.timed`
- `com.apple.toolkit.request-immediate-indexing.allow`
- `com.apple.trial.client`
- `com.apple.triald.client`
- `fairplay-client`

</details>

## Management profile keys

- `com.apple.configuration.intelligence.settings: AllowWritingTools`: Declarative setting for macOS 26.4 and later that controls Writing Tools availability, not the process. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/intelligence.settings.yaml))
- `com.apple.configuration.external-intelligence.settings: Enabled`: Declarative setting for macOS 26.4 and later that disables external intelligence integrations when false. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/external-intelligence.settings.yaml))
- `com.apple.applicationaccess: allowWritingTools`: Can disable Writing Tools. Introduced in macOS 15.0, deprecated in 26.4 in favor of the declarative setting. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.generativeexperiencesd` (agent): `/System/Library/LaunchAgents/com.apple.generativeexperiencesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [fix: take generativeexperiencesd and agentstored out of balanced (0.14.1)](https://github.com/OleksandrKrupko/mac-os-debloat/pull/32) (GitHub, 2026-11-19): Measures the Siri AI retry loop with different agents disabled and explains its cause.
2. [Siri AI stuck at high CPU when generativeexperiencesd is disabled (macOS 27)](https://github.com/OleksandrKrupko/mac-os-debloat/issues/31) (GitHub, 2026-11-09): The original report on macOS 27.2, with the reporter's fix.
3. [ci: Suppress the Apple Intelligence banner before UI tests](https://github.com/peatedapp/peated-ios/pull/71) (GitHub, 2026-10-20): For iOS simulator image builders: why the Apple Intelligence banner appears after first boot.
4. [Unlocking Apple's Private Cloud Compute: An Analysis of Privacy-Preserving Artificial Intelligence](https://arxiv.org/html/2605.24239) (arXiv, 2026-05-22): Traces requests from this daemon to privatecloudcomputed, mainly on macOS 15.5.
5. [fix(mobile): keep store screenshots free of system banners and show dictation](https://github.com/pingdotgg/t3code/pull/9548) (GitHub, 2026-09-04): A second, separate account of the iOS 26 simulator readiness banner, with a log line.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about generativeexperiencesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=generativeexperiencesd%3A%20&process=generativeexperiencesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22generativeexperiencesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
