---
name: "parsecd"
summary: "Manages the data behind Siri, Spotlight and Safari Suggestions, Lookup, #images and Apple News article search."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreParsec.framework/parsecd"
kind: agent
launchd_labels: ["com.apple.parsecd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# parsecd

Manages the data behind Siri, Spotlight and Safari Suggestions, Lookup, \#images and Apple News article search.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Spotlight Suggestions, Safari Suggestions, Siri Suggestions, Lookup and \#images, Apple News article search |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about parsecd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22parsecd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=parsecd%3A%20&process=parsecd) |

## What it does

It is a launchd agent for the logged-in user, inside the private CoreParsec framework, and unrelated to the Parsec remote desktop app. Apple's man page says it has no configuration options and that users should not run it manually.

**History.** The macOS Mojave man page, dated November 2, 2016, names only Siri Suggestions; the current one, dated July 12, 2020, names the other features too.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.parsecd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreParsec.framework/parsecd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.1 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.39 s in the first hour after startup |
| Wakeups, idle desktop | 79 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably online suggestions in Spotlight, Safari and Siri. (inferred)
- Probably Lookup, \#images search and Apple News article search. (inferred)

**Supported way to turn it off.** No single switch covers all of it. Partial switches: System Settings \> Spotlight \> Show Related Content, and Safari \> Settings \> Search \> Include Safari Suggestions.

## Why it gets busy

- Probably searches in Spotlight, Safari or Lookup, which get suggestions from Apple's servers. ([inferred](https://support.apple.com/en-us/101555))
- On macOS 10.14, users reported CPU spikes of 60% or more; for one, they returned only when Safari was reopened. ([reported](https://forums.macrumors.com/threads/parsecd-process-gone-crazy.2123025), not rechecked)

## What you can do

- If CPU use climbs while Safari is open, deselect Safari \> Settings \> Search \> Include Safari Suggestions, then check parsecd again. **Risk:** Safari Suggestions no longer appear. Lower CPU use is an inference, not a confirmed fix. ([inferred](https://support.apple.com/guide/safari/sfria1042d31/mac))
- If CPU use climbs during Spotlight searches, turn off System Settings \> Spotlight \> Show Related Content. **Risk:** Searches and Lookup lose partner content. The effect on CPU use is not confirmed. ([inferred](https://support.apple.com/guide/mac-help/mchl54d95e8a/mac))

## What it can reach

- **Entitlements:** 38, among them protected system storage (2), kernel and hardware (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.parsecd`.
- **Network:** Probably connects to \*.smoot.apple.com on TCP port 443. Apple lists those hosts for search services, including Siri, Spotlight, Lookup, Safari, News, Messages and Music, without naming parsecd.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.rootless.storage.coreparsec_feedbacks`

**Kernel and hardware:** `com.apple.private.kernel.override-cpumon`, `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.network.system-token-fetch`

**Other:** `application-identifier`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.app-distribution.private`, `com.apple.application-identifier`, `com.apple.coreduetd.allow`, `com.apple.datadetectors.source-write.system`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.managedconfiguration.profiled-access`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.applemediaservices`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.dprivacyd.allow`, `com.apple.private.power.notifications`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.subscriptionservice.all-sources.read-only`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readWrite`, `com.apple.proactive.PersonalizationPortrait.Topic.readWrite`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-group-containers`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.symptom_diagnostics.report`, `com.apple.trial.client`, `com.apple.trial.status.deployment-environment.allow`, `com.apple.trial.status.namespace-name.allow`, `seatbelt-profiles`

</details>

## Management profile keys

- `allowSpotlightInternetResults`: False disables Spotlight Internet search results in Siri Suggestions. Available since macOS 10.11. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowDefinitionLookup`: False disables definition lookup. Available since macOS 10.11, deprecated in 26.4 in favor of the declarative keyboard settings configuration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowAssistant`: False disables Siri. Available since macOS 14.0, deprecated in 26.4 in favor of the declarative Siri settings configuration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.parsecd` (agent): `/System/Library/LaunchAgents/com.apple.parsecd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Touristd and paresecd want to use your confidential information](https://community.jamf.com/t5/jamf-pro/touristd-and-paresecd-want-to-use-your-confidential-information/m-p/201105) (Jamf Nation Community, 2018-05-04): Admins trace repeated keychain prompts on High Sierra. One workaround weakens a keychain item's protection by opening it to all programs.
2. [parsecd process gone crazy](https://forums.macrumors.com/threads/parsecd-process-gone-crazy.2123025) (MacRumors Forums): Users link high CPU use on macOS 10.14 to Safari.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss parsecd

Seen it use too much CPU, or know what is missing here? [Open an issue about parsecd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=parsecd%3A%20&process=parsecd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22parsecd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/parsecd.md)
