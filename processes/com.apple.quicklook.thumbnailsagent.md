---
name: "com.apple.quicklook.ThumbnailsAgent"
summary: "Creates and caches the thumbnails that Finder and other apps show in place of generic file icons."
summary_basis: reported
path: "/System/Library/Frameworks/QuickLookThumbnailing.framework/Support/com.apple.quicklook.ThumbnailsAgent"
kind: agent
launchd_labels: ["com.apple.quicklook.ThumbnailsAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.quicklook.ThumbnailsAgent

Creates and caches the thumbnails that Finder and other apps show in place of generic file icons.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Finder file thumbnails, Quick Look, Spotlight results, Thumbnail extensions in third-party apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.quicklook.ThumbnailsAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.quicklook.ThumbnailsAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.quicklook.ThumbnailsAgent%3A%20&process=com.apple.quicklook.ThumbnailsAgent) |

## What it does

This per-user launchd agent in Apple's QuickLookThumbnailing framework is marked by its entitlements as a host for Quick Look extensions, so it probably also starts apps' thumbnail extensions for their own file types. A second Mach service, named CacheDelete, suggests that macOS can ask it to free cache space.

**History.** A user reported it on a macOS 10.13 beta in June 2017. In June 2018, researchers showed that its cache kept previews of files from encrypted containers.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.ThumbnailsAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/QuickLookThumbnailing.framework/Support/com.apple.quicklook.ThumbnailsAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.25 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Files without a cached thumbnail would probably show generic icons in Finder and other apps. (inferred)

## Why it gets busy

- Open Finder windows with files needing thumbnails. One user saw CPU use drop after closing them. ([reported](https://developer.apple.com/forums/thread/118440?page=2), not rechecked)
- Quick Look previews of large 3D files, such as STL and OBJ point clouds. One user reported high CPU and memory use on macOS 12.6. ([reported](https://developer.apple.com/forums/thread/118440?page=2), not rechecked)
- Possibly an iCloud Drive problem. On a macOS 10.13 beta, turning it off and on ended constant CPU use for one user. ([reported](https://developer.apple.com/forums/thread/79354), not rechecked)

## What you can do

- Close Finder windows, especially folders with many or large files, and see if CPU use drops. **Risk:** No data risk. The load may return when you reopen the folder. ([reported](https://developer.apple.com/forums/thread/118440?page=2), not rechecked)
- Clear the thumbnail cache in Terminal: qlmanage -r cache **Risk:** Thumbnails may appear slowly for a while. Not a confirmed cure for high CPU use. ([reported](https://objective-see.org/blog/blog_0x30.html))
- Turn iCloud Drive off and on in System Settings. This worked for one user on a macOS 10.13 beta. **Risk:** Can remove local copies of iCloud Drive files, which must download again. Let uploads finish first. ([reported](https://developer.apple.com/forums/thread/79354), not rechecked)

## What it can reach

- **Entitlements:** 16, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.quicklook.ThumbnailsAgent`, `com.apple.quicklook.ThumbnailsAgent.CacheDelete`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.FileProvider`, `com.apple.rootless.storage.QLThumbnailCache`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.developer.hardened-process`, `com.apple.fileprovider.enumerate`, `com.apple.fileprovider.fetch-url`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.daemon-container`, `com.apple.private.vfs.open-by-id`, `com.apple.quicklook.extension-host`, `com.apple.runningboard.quicklook`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.script-restrictions`, `com.apple.usermanagerd.persona.fetch`, `seatbelt-profiles`

</details>

## Files

- `$TMPDIR/../C/com.apple.QuickLook.thumbnailcache/`: Per-user thumbnail cache as described in 2018, really under /private/var/folders. Any code running as the user could read it then. ([source](https://objective-see.org/blog/blog_0x30.html))
- `$TMPDIR/../C/com.apple.QuickLook.thumbnailcache/index.sqlite`: Database with full paths and names of files that have thumbnails, as described in 2018. ([source](https://objective-see.org/blog/blog_0x30.html))
- `$TMPDIR/../C/com.apple.QuickLook.thumbnailcache/thumbnails.data`: Cached preview images, as described in 2018. They could outlast the original files. ([source](https://www.securing.pl/your-encrypted-photos-revealed-in-macos-cache/))

## launchd jobs

- `com.apple.quicklook.ThumbnailsAgent` (agent): `/System/Library/LaunchAgents/com.apple.quicklook.ThumbnailsAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Cache Me Outside](https://objective-see.org/blog/blog_0x30.html) (Objective-See, 2018-06): What the thumbnail cache records, when thumbnails are made, and how to clear it, as of 2018.
2. [Tackle QuickLook problems](https://eclecticlight.co/2026/05/20/tackle-quicklook-problems/) (The Eclectic Light Company, 2026-05-20): Help for wrong thumbnails, with log examples. Does not name this agent.
3. [com.apple.quicklook.ThumbnailsAgent CPU CPU Usage](https://developer.apple.com/forums/thread/118440?page=2) (Apple Developer Forums, 2019-06): Several users report high CPU use from Catalina beta to macOS 12.6, with triggers and workarounds.
4. [Your encrypted photos revealed in macOS cache](https://www.securing.pl/your-encrypted-photos-revealed-in-macos-cache/) (Securing, 2018-06-19): The original research on cached previews from encrypted volumes.
5. [How QuickLook provides thumbnails and previews](https://eclecticlight.co/2026/05/18/how-quicklook-provides-thumbnails-and-previews/) (The Eclectic Light Company, 2026-05-18): How recent macOS finds or creates a thumbnail, step by step. Does not name this agent.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss com.apple.quicklook.ThumbnailsAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.quicklook.ThumbnailsAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.quicklook.ThumbnailsAgent%3A%20&process=com.apple.quicklook.ThumbnailsAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.quicklook.ThumbnailsAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.quicklook.thumbnailsagent.md)
