---
name: "PhotosReliveWidget"
summary: "Probably the Photos app's widget extension, which appears to supply the desktop and Notification Center widgets showing recent photos and memories."
summary_basis: inferred
path: "/System/Applications/Photos.app/Contents/PlugIns/PhotosReliveWidget.appex/Contents/MacOS/PhotosReliveWidget"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PhotosReliveWidget

Probably the Photos app's widget extension, which appears to supply the desktop and Notification Center widgets showing recent photos and memories.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Photos app, Photos widgets, Desktop widgets, Notification Center, Memories in Photos |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about PhotosReliveWidget](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PhotosReliveWidget%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PhotosReliveWidget%3A%20&process=PhotosReliveWidget) |

## What it does

The sandboxed extension sits inside Photos.app, links WidgetKit, SwiftUI and the private Photos frameworks, and has entitlements for Photos storage, changes to memories, and the photo and media analysis services. No Apple page found names this process, so its link to the Photos widgets is inferred from its location and frameworks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Photos.PhotosReliveWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Photos.app/Contents/PlugIns/PhotosReliveWidget.appex/Contents/MacOS/PhotosReliveWidget`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 17 MB |
| CPU time, idle desktop | 0.05 s in 30 minutes, 0.74 s in the first hour after startup |
| Wakeups, idle desktop | 8 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Photos widgets would probably stop updating or show no content. (inferred)

## Why it gets busy

- Probably when a Photos widget is added or refreshes, because the process then has to read the photo library and prepare images. (inferred)

## What you can do

- If the process causes trouble, click the wallpaper, choose Edit Widgets, then click the Remove button on the Photos widget. Also check Notification Center for a second one. That this stops the process is inferred. **Risk:** No photos and memories in the widget until you add it again from the widget gallery. ([inferred](https://support.apple.com/108996))

## What it can reach

- **Privacy:** Apple lets it use without asking you: photos.
- **Entitlements:** 21, among them private user data (8), protected system storage (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.photos.allowcollectionshare`, `com.apple.private.photos.allowmemorymutation`, `com.apple.private.photos.service.internal.library`, `com.apple.private.photos.service.notification`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow-or-regional-prompt`, `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Photos`, `com.apple.rootless.storage.remotemanagementd`

**Other:** `com.apple.chronoservices`, `com.apple.developer.sensitivecontentanalysis.client`, `com.apple.mediaanalysisd.client`, `com.apple.photos.bourgeoisie`, `com.apple.private.accounts.allaccounts`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.photoanalysisd.access`, `com.apple.private.sociallayer.highlights`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Use Photos widgets on Mac](https://support.apple.com/guide/photos/pht97b7621fa/10.0/mac/15.0) (support.apple.com): Apple's short guide to the Photos widgets. It does not name the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss PhotosReliveWidget

Seen it use too much CPU, or know what is missing here? [Open an issue about PhotosReliveWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PhotosReliveWidget%3A%20&process=PhotosReliveWidget) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PhotosReliveWidget%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/photosrelivewidget.md)
