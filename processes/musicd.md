---
name: "musicd"
summary: "Probably the background service behind MusicKit, Apple's framework for app access to Apple Music and the user's music library."
summary_basis: inferred
path: "/System/Library/Frameworks/MusicKit.framework/Support/musicd"
kind: daemon
launchd_labels: ["com.apple.musicd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# musicd

Probably the background service behind MusicKit, Apple's framework for app access to Apple Music and the user's music library.

macOS 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/musicd)

## Is musicd a virus?

The genuine musicd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.musicd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/MusicKit.framework/Support/musicd`.

## What does musicd do?

It ships inside MusicKit.framework, runs as a root launchd daemon offering the Mach service com.apple.musicd, and links the MusicLibrary and iTunesCloud frameworks. Its entitlements cover Apple account access and Apple media services, but no public Apple description of its exact job was found.

**Starts.** On demand.

**Connected with.** Apps that use MusicKit, Apple Music.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: media library.
- **Entitlements:** 12, among them private user data (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.musicd`.
- **Network:** The com.apple.security.network.client entitlement allows outgoing connections. Destinations are undocumented; its media services and iTunesCloud ties suggest Apple's media servers, but this is an inference.

<details><summary>All 12 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Network and iCloud**

- `com.apple.security.network.client`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.atc.private`
- `com.apple.authkit.client.private`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applemediaservices`
- `com.apple.private.corewifi`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.musicd` (daemon): `/System/Library/LaunchDaemons/com.apple.musicd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about musicd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=musicd%3A%20&process=musicd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22musicd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
