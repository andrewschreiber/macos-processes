---
name: "MonogramPosterExtension"
summary: "Probably draws the monogram Contact Poster, the full-size contact image built from a person's initials, for Contacts and other apps."
summary_basis: inferred
path: "/System/iOSSupport/System/Library/Frameworks/ContactsUI.framework/PlugIns/MonogramPosterExtension.appex/Contents/MacOS/MonogramPosterExtension"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MonogramPosterExtension

Probably draws the monogram Contact Poster, the full-size contact image built from a person's initials, for Contacts and other apps.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Contacts, Contact Posters, Contact monograms, iOS Simulator in Xcode |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about MonogramPosterExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MonogramPosterExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MonogramPosterExtension%3A%20&process=MonogramPosterExtension) |

## What it does

This sandboxed app extension in Apple's ContactsUI framework, under iOSSupport, has PosterKit provider entitlements and links MonogramPoster, SwiftUI and Metal. No launchd job was found, so another process probably starts it on demand.

**History.** An October 2023 forum post names it in connection with Xcode 15. A user-made list of macOS 26 extensions includes com.apple.ContactsUI.MonogramPosterExtension, version 1.0. Its first macOS version is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ContactsUI.MonogramPosterExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/Frameworks/ContactsUI.framework/PlugIns/MonogramPosterExtension.appex/Contents/MacOS/MonogramPosterExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Monogram Contact Posters would probably not draw or update. (inferred)

## Why it gets busy

- Xcode 15 and 15.1 beta 1: a developer reported that poster extensions, including this one, used CPU until killed, in Simulator and previews, not the Mac's own copy. ([reported](https://developer.apple.com/forums/thread/735876))

## What you can do

- For a busy copy from an iOS 17 Simulator, use Xcode 15.1 or later with an iOS 17.2 or later runtime, where an Apple engineer said the thread's problem is fixed. **Risk:** Tests move to a newer iOS runtime. May not cover every case, as the Apple reply does not name the poster extensions. ([documented](https://developer.apple.com/forums/thread/735876))

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.QuartzCore.global-capture`, `com.apple.QuartzCore.secure-mode`, `com.apple.posterkit.enhanced-memory-limits`, `com.apple.posterkit.provider`, `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Xcode Canvas Simulator cause multiple diagnosticd processes to run and 100% CPU](https://developer.apple.com/forums/thread/735876) (Apple Developer Forums, 2023-08): Developers describe runaway poster extensions, and an Apple engineer names the fixed release.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss MonogramPosterExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about MonogramPosterExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MonogramPosterExtension%3A%20&process=MonogramPosterExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MonogramPosterExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/monogramposterextension.md)
