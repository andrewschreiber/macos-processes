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

macOS 26, 27 · Seen on a Mac, not yet in a VM · app extension

[Web page with charts](https://usesour.com/docs/macos/monogramposterextension)

## Why is MonogramPosterExtension using so much CPU?

- Xcode 15 and 15.1 beta 1: a developer reported that poster extensions, including this one, used CPU until killed, in Simulator and previews, not the Mac's own copy. ([developer.apple.com](https://developer.apple.com/forums/thread/735876), reported)

## What you can do

- For a busy copy from an iOS 17 Simulator, use Xcode 15.1 or later with an iOS 17.2 or later runtime, where an Apple engineer said the thread's problem is fixed. **Risk:** Tests move to a newer iOS runtime. May not cover every case, as the Apple reply does not name the poster extensions. ([developer.apple.com](https://developer.apple.com/forums/thread/735876), documented)

## Is MonogramPosterExtension a virus?

The genuine MonogramPosterExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ContactsUI.MonogramPosterExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/Frameworks/ContactsUI.framework/PlugIns/MonogramPosterExtension.appex/Contents/MacOS/MonogramPosterExtension`.

## Can I disable MonogramPosterExtension?

- Monogram Contact Posters would probably not draw or update. (inferred)

## What does MonogramPosterExtension do?

This sandboxed app extension in Apple's ContactsUI framework, under iOSSupport, has PosterKit provider entitlements and links MonogramPoster, SwiftUI and Metal. No launchd job was found, so another process probably starts it on demand.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Contacts, Contact Posters, Contact monograms, iOS Simulator in Xcode.

**History.** An October 2023 forum post names it in connection with Xcode 15. A user-made list of macOS 26 extensions includes com.apple.ContactsUI.MonogramPosterExtension, version 1.0. Its first macOS version is not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All 5 entitlements</summary>

**Other**

- `com.apple.QuartzCore.global-capture`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.posterkit.enhanced-memory-limits`
- `com.apple.posterkit.provider`
- `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Xcode Canvas Simulator cause multiple diagnosticd processes to run and 100% CPU](https://developer.apple.com/forums/thread/735876) (Apple Developer Forums, 2023-08): Developers describe runaway poster extensions, and an Apple engineer names the fixed release.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about MonogramPosterExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MonogramPosterExtension%3A%20&process=MonogramPosterExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MonogramPosterExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
