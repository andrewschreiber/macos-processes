---
name: "AMPLibraryAgent"
summary: "Manages the user's media library for the Music and TV apps, in the background as the logged-in user."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AMPLibrary.framework/Versions/A/Support/AMPLibraryAgent"
kind: agent
launchd_labels: ["com.apple.AMPLibraryAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AMPLibraryAgent

Manages the user's media library for the Music and TV apps, in the background as the logged-in user.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/amplibraryagent)

## Why is AMPLibraryAgent using so much CPU?

- A Music library that is not fully indexed yet, which Serato links to heavy CPU use by this process. ([support.serato.com](https://support.serato.com/hc/en-us/articles/360001243735), reported, not rechecked)
- The first period after a macOS upgrade, as users described after moving to Catalina. ([discussions.apple.com](https://web.archive.org/web/20261116185946/https://discussions.apple.com/thread/250715244), reported, not rechecked)
- A Music library on an external drive, which one user saw it access continuously, even after quitting Music. ([macmost.com](https://macmost.com/how-to-store-your-music-on-an-external-drive.html), reported)

## What you can do

- If an external drive with your Music library will not eject, quit Music, log out and back in, then eject it. **Risk:** Closes all open apps, so save first. One user's workaround. ([macmost.com](https://macmost.com/how-to-store-your-music-on-an-external-drive.html), reported)
- If CPU use stays high, turn off Media Sharing in System Settings \> General \> Sharing, then restart. One user later turned it back on without the problem returning. **Risk:** Other devices cannot reach your shared library while it is off. Catalina-era report. ([discussions.apple.com](https://web.archive.org/web/20261116185946/https://discussions.apple.com/thread/250715244), reported, not rechecked)

## Is AMPLibraryAgent a virus?

The genuine AMPLibraryAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AMPLibraryAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AMPLibrary.framework/Versions/A/Support/AMPLibraryAgent`.

## Can I disable AMPLibraryAgent?

- Probably library access in the Music and TV apps. (inferred)

## What does AMPLibraryAgent do?

launchd starts it for each user as com.apple.AMPLibraryAgent, with separate Mach services for the library and for sharing; Apple's man page says users should not run it manually, and it has no configuration options. User reports say it can keep working after you quit Music.

**Starts.** On demand.

**Connected with.** Music app, TV app.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.6 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.46 s in the first hour after startup |
| Wakeups, idle desktop | 112 in 30 minutes |
| Started by launchd | 3 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFileProviderDomain`, media library, photos, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`, `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 37, among them private user data (2), protected system storage (1), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.amp.library`, `com.apple.amp.library.framework`, `com.apple.amp.library.sharing`.

<details><summary>All 37 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage**

- `com.apple.private.security.storage.mobilesync.heritable`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.private.aps-connection-initiate`
- `com.apple.private.network.system-token-fetch`

**Other**

- `adi-client`
- `com.apple.PairingManager.Read`
- `com.apple.PairingManager.RemovePeer`
- `com.apple.PairingManager.Write`
- `com.apple.amp.artwork.client`
- `com.apple.amp.mediasharingd.client`
- `com.apple.application-identifier`
- `com.apple.authkit.client.internal`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.cdp.recoverykey`
- `com.apple.corespotlight.search.allowed.bundleIDs`
- `com.apple.mediaremote.allow`
- `com.apple.private.DeviceSupportUpdater.requestor`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.applemediaservices`
- `com.apple.private.audio.notification-wake-audio`
- `com.apple.private.bmk.allow`
- `com.apple.private.bookkit`
- `com.apple.private.commerce`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.fpsd.client`
- `com.apple.private.podcasts.PodcastContentService.client`
- `com.apple.private.rtcreportingd`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Management profile keys

- `allowMusicService (com.apple.applicationaccess)`: If false, disables the Music service and reverts the Music app to classic mode. Apple does not say it stops this agent. macOS 10.12 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowMediaSharingModification (com.apple.applicationaccess)`: If false, prevents changes to Media Sharing settings. It does not turn off sharing or this agent. macOS 15.1 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AMPLibraryAgent` (agent): `/System/Library/LaunchAgents/com.apple.AMPLibraryAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [After upgrading, process AMPLibraryAgent is taking up 100% of CPU](https://web.archive.org/web/20261116185946/https://discussions.apple.com/thread/250715244) (Apple Community, archived copy): Users compare causes of high CPU after an upgrade, including Media Sharing.
2. [AMPUnplugged](https://strawberrysw.com/ampunplugged/) (Strawberry Software): Vendor page for a tool that stops the agents before ejecting; claims not tested here.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AMPLibraryAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AMPLibraryAgent%3A%20&process=AMPLibraryAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AMPLibraryAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
