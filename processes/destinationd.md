---
name: "destinationd"
summary: "Probably a Maps background agent that collects likely destinations and predicts your next one for suggestions in Maps."
summary_basis: inferred
path: "/System/Library/CoreServices/destinationd"
kind: agent
launchd_labels: ["com.apple.maps.destinationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# destinationd

Probably a Maps background agent that collects likely destinations and predicts your next one for suggestions in Maps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Maps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about destinationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22destinationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=destinationd%3A%20&process=destinationd) |

## What it does

It is an Apple launchd agent that runs as the logged-in user, with the signing identifier com.apple.maps.destinationd. Its Mach services are named donations, predictions, signalPipeline and sources, which suggests that it takes in signals and returns predictions. Its entitlements cover learned places, visits and predictions from CoreRoutine, and it links EventKit, WeatherKit, Core ML and MapsSuggestions. We found no Apple document that describes it, so its exact job is an inference from these facts.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.maps.destinationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/destinationd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 74, among them private user data (3), protected system storage (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.maps.destinationd.donations`, `com.apple.maps.destinationd.predictions`, `com.apple.maps.destinationd.signalPipeline`, `com.apple.maps.destinationd.sources`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.CoreRoutine.LocationOfInterest.Delete`, `com.apple.CoreRoutine.Prediction`, `com.apple.CoreRoutine.VehicleLocation`, `com.apple.CoreRoutine.Visit`, `com.apple.DiagnosticExtensions.extension`, `com.apple.accounts.idms.fullaccess`, `com.apple.appprotectiond.read.access`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.cards.all-access`, `com.apple.chronoservices`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.developer.weatherkit`, `com.apple.finance.private`, `com.apple.finance.store`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`, `com.apple.findmy.findmylocate.settings`, `com.apple.frontboard.launchapplications`, `com.apple.geoservices.navigation_info`, `com.apple.geoservices.setanydefault`, `com.apple.intents.extension.discovery`, `com.apple.intents.uiextension.discovery`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.private_info`, `com.apple.locationd.route_hint`, `com.apple.locationd.slv_configurer`, `com.apple.locationd.spectator`, `com.apple.locationd.usage_oracle`, `com.apple.maps.model-access`, `com.apple.maps.virtualgarage.vehicles`, `com.apple.mobile.deleted.AllowFreeSpace`, `com.apple.payment.all-access`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.externalaccessory.showallaccessories`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.suggestions.events`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.proactive.PersonalizationPortrait.Connections`, `com.apple.proactive.PersonalizationPortrait.Location.readOnly`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.geoservices`, `com.apple.security.ts.location-services`, `com.apple.security.ts.tmpdir`, `com.apple.trial.client`, `fairplay-client`, `platform-application`

</details>

## launchd jobs

- `com.apple.maps.destinationd` (agent): `/System/Library/LaunchAgents/com.apple.maps.destinationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss destinationd

Seen it use too much CPU, or know what is missing here? [Open an issue about destinationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=destinationd%3A%20&process=destinationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22destinationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/destinationd.md)
