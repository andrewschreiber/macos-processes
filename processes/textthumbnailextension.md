---
name: "TextThumbnailExtension"
summary: "Makes the thumbnails of plain text files that Finder and other apps show in place of a generic icon."
summary_basis: reported
path: "/System/Library/ExtensionKit/Extensions/TextThumbnailExtension.appex/Contents/MacOS/TextThumbnailExtension"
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

# TextThumbnailExtension

Makes the thumbnails of plain text files that Finder and other apps show in place of a generic icon.

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · app extension

[Web page with charts](https://usesour.com/docs/macos/textthumbnailextension)

## Why it gets busy

- An app or Finder asks for a thumbnail of a plain text file. ([github.com](https://github.com/skadauke/redlines/pull/1660), reported)
- Probably also when you open a folder with many text files whose thumbnails are not cached. (inferred)

## Is TextThumbnailExtension a virus?

The genuine TextThumbnailExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.thumbnail.TextExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/TextThumbnailExtension.appex/Contents/MacOS/TextThumbnailExtension`.

## Can I disable TextThumbnailExtension?

- Plain text files would probably show a generic icon. (inferred)

**Supported way to turn it off.** In Finder, choose View \> Show View Options and clear "Show icon preview". This turns off thumbnails for all file types in that view, but other apps can still ask for them.

## What does TextThumbnailExtension do?

This Quick Look extension ships inside macOS; Apple has no public page about it by name. In developers' tests on macOS 27, it ran for files whose type conforms to plain text, such as .txt, but for Markdown files a third-party extension sometimes ran instead.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Finder icon previews, Quick Look thumbnails, Plain text files.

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

## Discussion elsewhere

1. [Quick Look: the thumbnail extension stays: Finder draws its page for .qmd and .Rmd where the type is listed](https://github.com/skadauke/redlines/pull/1660) (GitHub, 2026-11-30): Tests on macOS 27.0.1 of which text file types launch this extension or a third-party one.
2. [Quick Look: a Markdown file's Finder thumbnail is Redlines', measured](https://github.com/skadauke/redlines/pull/1737) (GitHub, 2026-11-30): Follow-up test where a third-party extension made the Markdown thumbnail.
3. [Quick Look: Finder's thumbnails of Markdown files come from macOS's text thumbnailer, never Redlines'](https://github.com/skadauke/redlines/issues/1560) (GitHub, 2026-11-29): Names the process for a Markdown file. A later correction says the result could not be reproduced.

## What is missing

How to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about TextThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TextThumbnailExtension%3A%20&process=TextThumbnailExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TextThumbnailExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
