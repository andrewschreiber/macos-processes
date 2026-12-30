---
name: "PackageThumbnailExtension"
summary: "Probably makes Quick Look thumbnails for files macOS treats as packages. Apple does not document it, and we found no page naming it."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/PackageThumbnailExtension.appex/Contents/MacOS/PackageThumbnailExtension"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PackageThumbnailExtension

Probably makes Quick Look thumbnails for files macOS treats as packages. Apple does not document it, and we found no page naming it.

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · app extension

[Web page with charts](https://usesour.com/docs/macos/packagethumbnailextension)

## Is PackageThumbnailExtension a virus?

The genuine PackageThumbnailExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.thumbnail.PackageExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/PackageThumbnailExtension.appex/Contents/MacOS/PackageThumbnailExtension`.

## Can I disable PackageThumbnailExtension?

- Files it handles would probably show a generic icon instead of a thumbnail. ([developer.apple.com](https://developer.apple.com/documentation/quicklookthumbnailing.md), inferred)

## What does PackageThumbnailExtension do?

This Apple extension in the system ExtensionKit folder links the QuickLookThumbnailing framework and has no launchd job, so the system probably starts it on request. Its identifier points to packages, but it is not known if that means document packages, installer packages or both.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Quick Look thumbnails, Finder.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Other**

- `com.apple.developer.hardened-process`
- `com.apple.private.extension-sandbox-profile`
- `com.apple.private.security.message-filter`
- `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about PackageThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PackageThumbnailExtension%3A%20&process=PackageThumbnailExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PackageThumbnailExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
