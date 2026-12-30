---
name: "watchlistd"
summary: "Background support daemon for the Apple TV app, run for the logged-in user."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/WatchListKit.framework/Support/watchlistd"
kind: agent
launchd_labels: ["com.apple.watchlistd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# watchlistd

Background support daemon for the Apple TV app, run for the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple TV app, Watchlist and Continue Watching rows in the Apple TV app, Apple TV app notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about watchlistd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22watchlistd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=watchlistd%3A%20&process=watchlistd) |

## What it does

The tldr pages project says it manages the app's watch list and should not be started by hand. Its launchd job also registers for notifications of the TV app (com.apple.tv), and it links Apple's frameworks for accounts, TV provider subscriptions and now-playing media, though Apple does not explain how it uses them.

**History.** Its man page is dated December 1, 2020, not necessarily when the process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.watchlistd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/WatchListKit.framework/Support/watchlistd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the Watchlist in the Apple TV app stops updating, and app notifications may not arrive; no source confirms this. (inferred)

## What it can reach

- **Entitlements:** 52, among them credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.watchlistd`, `com.apple.aps.watchlistd.dev`, `com.apple.usernotifications.delegate.com.apple.tv`, `com.apple.watchlistd.aps.demo`, `com.apple.watchlistd.xpc`.
- **Network:** Probably receives Apple push messages, because its launchd job registers push service names. Its servers are not documented.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.aps-connection-initiate`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `adi-client`, `application-identifier`, `com.apple.VideoSubscriberAccount.AnalyticsService.ReportFederatedEvents`, `com.apple.ap.adservicesd.statusconditionclient.allow_write`, `com.apple.appletv.pbs.allow-screen-saver`, `com.apple.appletv.pbs.bulletin-service-access`, `com.apple.appletv.pbs.user-presentation-service-access`, `com.apple.appletv.pbs.user-profiles`, `com.apple.appstored.install-system-apps`, `com.apple.authkit.client.private`, `com.apple.bulletinboard.dataprovider`, `com.apple.chronoservices`, `com.apple.frontboard.launchapplications`, `com.apple.itunesstored.private`, `com.apple.locationd.effective_bundle`, `com.apple.managedconfiguration.profiled.set`, `com.apple.mediaremote.now-playing-read-access`, `com.apple.private.InstallCoordination.allowed`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.followup`, `com.apple.private.launchservices.suppresscustomschemeprompt`, `com.apple.private.mobileinstall.allowedSPI`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sportskit.session.client`, `com.apple.private.subscriptionservice.all-sources.read-only`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-groups`, `com.apple.security.ts.springboard-services`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.activateRemoteAlert`, `com.apple.symptom_analytics.query`, `com.apple.watchlist.private`, `fairplay-client`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.watchlistd` (agent): `/System/Library/LaunchAgents/com.apple.watchlistd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [watchlistd(8) man page](https://keith.github.io/xcode-man-pages/watchlistd.8.html) (keith.github.io, 2020-12-01): Web copy of Apple's man page.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss watchlistd

Seen it use too much CPU, or know what is missing here? [Open an issue about watchlistd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=watchlistd%3A%20&process=watchlistd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22watchlistd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/watchlistd.md)
