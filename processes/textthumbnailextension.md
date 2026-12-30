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

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Finder icon previews, Quick Look thumbnails, Plain text files |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about TextThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TextThumbnailExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TextThumbnailExtension%3A%20&process=TextThumbnailExtension) |

## What it does

This Quick Look extension ships inside macOS; Apple has no public page about it by name. In developers' tests on macOS 27, it ran for files whose type conforms to plain text, such as .txt, but for Markdown files a third-party extension sometimes ran instead.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.thumbnail.TextExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/TextThumbnailExtension.appex/Contents/MacOS/TextThumbnailExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Plain text files would probably show a generic icon. (inferred)

**Supported way to turn it off.** In Finder, choose View \> Show View Options and clear "Show icon preview". This turns off thumbnails for all file types in that view, but other apps can still ask for them.

## Why it gets busy

- An app or Finder asks for a thumbnail of a plain text file. ([reported](https://github.com/skadauke/redlines/pull/1660))
- Probably also when you open a folder with many text files whose thumbnails are not cached. (inferred)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.developer.hardened-process`, `com.apple.private.extension-sandbox-profile`, `com.apple.private.security.message-filter`, `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Quick Look: the thumbnail extension stays: Finder draws its page for .qmd and .Rmd where the type is listed](https://github.com/skadauke/redlines/pull/1660) (GitHub, 2026-11-30): Tests on macOS 27.0.1 of which text file types launch this extension or a third-party one.
2. [Quick Look: a Markdown file's Finder thumbnail is Redlines', measured](https://github.com/skadauke/redlines/pull/1737) (GitHub, 2026-11-30): Follow-up test where a third-party extension made the Markdown thumbnail.
3. [Quick Look: Finder's thumbnails of Markdown files come from macOS's text thumbnailer, never Redlines'](https://github.com/skadauke/redlines/issues/1560) (GitHub, 2026-11-29): Names the process for a Markdown file. A later correction says the result could not be reproduced.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss TextThumbnailExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about TextThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TextThumbnailExtension%3A%20&process=TextThumbnailExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TextThumbnailExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/textthumbnailextension.md)
