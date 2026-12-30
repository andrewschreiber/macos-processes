---
name: "quicklookd"
summary: "Quick Look's background daemon, which passes thumbnail and preview requests from apps such as Finder to the plug-in for that file type."
summary_basis: documented
path: "/System/Library/Frameworks/QuickLook.framework/Resources/quicklookd.app/Contents/MacOS/quicklookd"
kind: agent
launchd_labels: ["com.apple.quicklook"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# quicklookd

Quick Look's background daemon, which passes thumbnail and preview requests from apps such as Finder to the plug-in for that file type.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/quicklookd)

## Why it gets busy

- An app asks for a preview or thumbnail of a type Quick Look does not handle natively, so the daemon finds and loads a generator. ([developer.apple.com](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/Quicklook_Programming_Guide/Articles/QLArchitecture.html), documented)

**Normal or not?** It is expected to come and go: Apple's archived guide says Quick Look can end it when idle and restart it at once after a crash.

## What you can do

- Run qlmanage -r in Terminal to reset quicklookd and the generator cache of Quick Look clients. **Risk:** Thumbnails may be slower for a while. One Mac writer calls it a last resort. ([developer.apple.com](https://developer.apple.com/library/mac/documentation/userexperience/conceptual/quicklook_programming_guide/Articles/QLDebugTest.html), documented)
- As a possible last resort, run qlmanage -r cache in Terminal to reset the thumbnail cache. **Risk:** Clears stored thumbnails. ([eclecticlight.co](https://eclecticlight.co/2024/04/05/a-quick-look-at-quicklook-and-its-problems/), reported)
- If quicklookd holds a file on a drive that will not eject, close the Quick Look preview and eject again. **Risk:** None reported for closing the preview; force ejecting can lose data. ([ejecta.app](https://www.ejecta.app/en/blog/quicklook-holding-drive-hostage/), reported)

## Is quicklookd a virus?

The genuine quicklookd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.QuickLookDaemon"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/QuickLook.framework/Resources/quicklookd.app/Contents/MacOS/quicklookd`.

## Can I disable quicklookd?

- Previews and thumbnails that depend on a generator it loads would probably not appear. ([developer.apple.com](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/Quicklook_Programming_Guide/Articles/QLArchitecture.html), inferred)

## What does quicklookd do?

It picks a generator by the document's content type, loads it on first request, and returns the result over a Mach port. Articles from May 2026 describe a thumbnailing daemon without naming quicklookd, so how much work it still does is not clear.

**Starts.** On demand.

**Connected with.** Quick Look previews, Finder thumbnails.

**History.** Introduced in Mac OS X 10.5 in 2007. macOS 10.14 closed off the thumbnail cache, 10.15 began a move to the QuickLook Thumbnailing framework, and 15.0 replaced third-party generators with app extensions.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 6, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.quicklook`, `com.apple.quicklookd.xpc`.

<details><summary>All 6 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.rootless.storage.QLThumbnailCache`

**Other**

- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.hardened-process.hardened-heap`
- `com.apple.tailspin.dump-output`

</details>

## Files

- `/var/folders/.../com.apple.QuickLook.thumbnailcache`: Per-user thumbnail cache in a randomly named folder, with a database file and raw thumbnail images. ([source](https://en.wikipedia.org/wiki/Quick_Look))
- `/System/Library/QuickLook`: Generators supplied with macOS. ([source](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/Quicklook_Programming_Guide/Articles/QLArchitecture.html))

## launchd jobs

- `com.apple.quicklook` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.quicklook.plist`

## Security history

- [CVE-2026-84548](https://support.apple.com/en-us/149042), fixed in macOS Tahoe 26.7: Processing a maliciously crafted document may lead to an out-of-bounds read. Apple names the component Quick Look, not this process.
- [CVE-2026-43656](https://support.apple.com/en-us/127115), fixed in macOS Tahoe 26.5: Parsing a maliciously crafted file may lead to an unexpected app termination. Apple names the component Quick Look, not this process.
- [CVE-2024-44195](https://support.apple.com/en-us/121564), fixed in macOS Sequoia 15.1: An app may be able to read arbitrary files. Apple names the component Quick Look, not this process.
- [CVE-2023-32401](https://support.apple.com/en-us/106333), fixed in macOS Ventura 13.4: Parsing an office document may lead to an unexpected app termination or arbitrary code execution. Apple names the component Quick Look, not this process.

## Discussion elsewhere

1. [Tackle QuickLook problems](https://eclecticlight.co/2026/05/20/tackle-quicklook-problems/) (eclecticlight.co, 2026-05-20): Current steps for missing or generic thumbnails in Quick Look as a whole; does not name quicklookd.
2. [How QuickLook provides thumbnails and previews](https://eclecticlight.co/2026/05/18/how-quicklook-provides-thumbnails-and-previews/) (eclecticlight.co, 2026-05-18): Traces how recent macOS makes and caches thumbnails. Names a thumbnailing daemon, not quicklookd.
3. [Quick Look Programming Guide: Quick Look Architecture](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/Quicklook_Programming_Guide/Articles/QLArchitecture.html) (developer.apple.com): Apple's archived account of how the daemon, client apps and generators work together; predates app extensions.
4. [How Sequoia has changed QuickLook and its thumbnails](https://eclecticlight.co/2024/10/31/how-sequoia-has-changed-quicklook-and-its-thumbnails/) (eclecticlight.co, 2024-10-31): Explains why custom thumbnails vanished in macOS 15. Does not name quicklookd.
5. [A quick look at QuickLook and its problems](https://eclecticlight.co/2024/04/05/a-quick-look-at-quicklook-and-its-problems/) (eclecticlight.co, 2024-04-05): Covers qlmanage testing, resets, and why Finder can hold gigabytes of thumbnails in memory.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about quicklookd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=quicklookd%3A%20&process=quicklookd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22quicklookd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
