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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apps that use MusicKit, Apple Music |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about musicd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22musicd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=musicd%3A%20&process=musicd) |

## What it does

It ships inside MusicKit.framework, runs as a root launchd daemon offering the Mach service com.apple.musicd, and links the MusicLibrary and iTunesCloud frameworks. Its entitlements cover Apple account access and Apple media services, but no public Apple description of its exact job was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.musicd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/MusicKit.framework/Support/musicd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: media library.
- **Entitlements:** 12, among them private user data (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.musicd`.
- **Network:** The com.apple.security.network.client entitlement allows outgoing connections. Destinations are undocumented; its media services and iTunesCloud ties suggest Apple's media servers, but this is an inference.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `com.apple.CommCenter.fine-grained`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.atc.private`, `com.apple.authkit.client.private`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.corewifi`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.musicd` (daemon): `/System/Library/LaunchDaemons/com.apple.musicd.plist`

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
- Its files on disk

## Discuss musicd

Seen it use too much CPU, or know what is missing here? [Open an issue about musicd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=musicd%3A%20&process=musicd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22musicd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/musicd.md)
