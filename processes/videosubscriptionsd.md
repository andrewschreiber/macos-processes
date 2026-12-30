---
name: "videosubscriptionsd"
summary: "Probably tracks video streaming subscriptions and accounts that apps register, for use by the Apple TV app."
summary_basis: inferred
path: "/usr/libexec/videosubscriptionsd"
kind: agent
launchd_labels: ["com.apple.videosubscriptionsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# videosubscriptionsd

Probably tracks video streaming subscriptions and accounts that apps register, for use by the Apple TV app.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/videosubscriptionsd)

## Is videosubscriptionsd a virus?

The genuine videosubscriptionsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.videosubscriptionsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/videosubscriptionsd`.

## Can I disable videosubscriptionsd?

- The Apple TV app may not learn about subscriptions in other video apps. ([developer.apple.com](https://developer.apple.com/documentation/videosubscriberaccount.md), inferred)
- Video apps may fail to read or update the user accounts they register. ([developer.apple.com](https://developer.apple.com/documentation/videosubscriberaccount/vsuseraccountmanager.md), inferred)

## What does videosubscriptionsd do?

This launchd agent runs as the logged-in user, offers the service com.apple.VideoSubscriberAccount.videosubscriptionsd and links Apple's Video Subscriber Account framework, which Apple says also supports secure communication with a TV provider's authentication service. The man page says only that it is not meant to be invoked directly.

**Starts.** On demand.

**Connected with.** Apple TV app, Video streaming apps that register a subscription or user account.

**History.** The man page is dated November 30, 2016. A third-party guide says the process arrived with macOS 10.12.5, users reported high CPU use on macOS Sierra in 2017, and Apple published no cause.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 30, among them private user data (3), credentials and keys (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.VideoSubscriberAccount.videosubscriptionsd`.
- **Network:** Probably uses iCloud (CloudKit) and Apple's push service, as it holds entitlements for both. No source found describes its actual connections.

<details><summary>All 30 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`

**Other**

- `application-identifier`
- `com.apple.VideoSubscriberAccount.DeveloperService`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.applemediaservices`
- `com.apple.private.userprofiles.read`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.*`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.remote-alert`
- `com.apple.watchlist.private`
- `fairplay-client`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/Application Support/videosubscriptionsd/VSSubscriptions.sqlite`: Database, with -shm and -wal files, reported by a user in an old Apple Community thread. Not confirmed for macOS 27. ([source](https://web.archive.org/web/20261116220524/https://discussions.apple.com/thread/7908475))

## launchd jobs

- `com.apple.videosubscriptionsd` (agent): `/System/Library/LaunchAgents/com.apple.videosubscriptionsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [App Crash after some days - videosubcriptionsd](https://developer.apple.com/forums/thread/105147) (Apple Developer Forums, 2018-06): Crash report from an iPad on iOS 11.3, not a Mac, showing a crash on the subscription migration queue.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about videosubscriptionsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=videosubscriptionsd%3A%20&process=videosubscriptionsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22videosubscriptionsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
