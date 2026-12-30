---
name: "BooksSpotlightExtension"
summary: "Probably adds Books content to the Spotlight index so it can appear in Mac searches."
summary_basis: inferred
path: "/System/Applications/Books.app/Contents/PlugIns/BooksSpotlightExtension.appex/Contents/MacOS/BooksSpotlightExtension"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BooksSpotlightExtension

Probably adds Books content to the Spotlight index so it can appear in Mac searches.

macOS 14, 15, 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/booksspotlightextension)

## Why it gets busy

- Possibly when Spotlight asks Books to rebuild a missing or outdated index while Books is closed; Apple documents this only for reindexing extensions in general. ([developer.apple.com](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md), inferred)

## Is BooksSpotlightExtension a virus?

The genuine BooksSpotlightExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.iBooks.iBooksSpotlightExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Books.app/Contents/PlugIns/BooksSpotlightExtension.appex/Contents/MacOS/BooksSpotlightExtension`.

## Can I disable BooksSpotlightExtension?

- Books results in Spotlight may be missing or outdated. (inferred)

## What does BooksSpotlightExtension do?

This sandboxed app extension inside Books.app links Apple's CoreSpotlight framework and has no launchd job of its own. It may be a Core Spotlight extension of the type Apple describes for rebuilding an app's index when the app is not running, but no source found confirms it.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Books, Spotlight.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, but no source found says whether it makes any or to what.

<details><summary>All 6 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.private.corespotlight.internal`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about BooksSpotlightExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BooksSpotlightExtension%3A%20&process=BooksSpotlightExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BooksSpotlightExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
