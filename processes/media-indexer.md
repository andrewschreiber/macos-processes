---
name: "media-indexer"
summary: "Indexes your music library for Siri, so it can quickly find artists, genres, composers, playlists and podcasts."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/AssistantServices.framework/Versions/A/XPCServices/media-indexer.xpc/Contents/MacOS/media-indexer"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# media-indexer

Indexes your music library for Siri, so it can quickly find artists, genres, composers, playlists and podcasts.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/media-indexer)

## Why is media-indexer using so much CPU?

- Probably building or updating its index, which would take more work for a large library. (inferred)
- One user on macOS Mojave reported high CPU use for minutes at a time, several times an hour. We found no confirmed cause. ([discussions.apple.com](https://web.archive.org/web/20261116192721/https://discussions.apple.com/thread/250170530), reported, not rechecked)

## Is media-indexer a virus?

The genuine media-indexer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.siri.media-indexer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AssistantServices.framework/Versions/A/XPCServices/media-indexer.xpc/Contents/MacOS/media-indexer`.

## Can I disable media-indexer?

- Siri may be slower or less able to find items in the local media library. (inferred)

## What does media-indexer do?

This XPC service in Apple's private AssistantServices framework has no launchd job, runs in the app sandbox with Music folder entitlements, and links Apple's iTunesLibrary framework. The description of its job comes from Heise, not from Apple.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Siri, Music, Podcasts.

**History.** Heise listed it at the same path in macOS Sierra; we found no source for when it first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: media library.
- **Entitlements:** 10, among them private user data (1). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.itunesstored.private`
- `com.apple.private.applemediaservices`
- `com.apple.security.app-sandbox`
- `com.apple.security.assets.music.read-only`
- `com.apple.security.assets.music.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Files

- `~/Library/Containers/com.apple.siri.media-indexer/Data`: Sandbox container for its index files, as reported for macOS Sierra. ([source](https://www.heise.de/mac-and-i/artikel/Die-Systemprozesse-von-macOS-Sierra-3715619.html?seite=3))

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about media-indexer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=media-indexer%3A%20&process=media-indexer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22media-indexer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
