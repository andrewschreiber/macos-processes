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

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Quick Look thumbnails, Finder |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about PackageThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PackageThumbnailExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PackageThumbnailExtension%3A%20&process=PackageThumbnailExtension) |

## What it does

This Apple extension in the system ExtensionKit folder links the QuickLookThumbnailing framework and has no launchd job, so the system probably starts it on request. Its identifier points to packages, but it is not known if that means document packages, installer packages or both.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.thumbnail.PackageExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/PackageThumbnailExtension.appex/Contents/MacOS/PackageThumbnailExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Files it handles would probably show a generic icon instead of a thumbnail. ([inferred](https://developer.apple.com/documentation/quicklookthumbnailing.md))

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.developer.hardened-process`, `com.apple.private.extension-sandbox-profile`, `com.apple.private.security.message-filter`, `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss PackageThumbnailExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about PackageThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PackageThumbnailExtension%3A%20&process=PackageThumbnailExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PackageThumbnailExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/packagethumbnailextension.md)
