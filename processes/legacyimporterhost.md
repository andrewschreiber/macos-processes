---
name: "LegacyImporterHost"
summary: "Probably a sandboxed helper that loads older-style Spotlight importer plug-ins to read searchable file details. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FileDerivatives.framework/PlugIns/LegacyImporterHost.appex/Contents/MacOS/LegacyImporterHost"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# LegacyImporterHost

Probably a sandboxed helper that loads older-style Spotlight importer plug-ins to read searchable file details. Apple does not document it.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Spotlight |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about LegacyImporterHost](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LegacyImporterHost%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LegacyImporterHost%3A%20&process=LegacyImporterHost) |

## What it does

This app extension in Apple's private FileDerivatives framework links CoreSpotlight, has a custom sandbox exception, and turns off library validation, so it can load code signed by other developers. Its role as a Spotlight importer host is inferred from these facts, and no source was found that confirms it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FileDerivativeService.LegacyImporterHost.LegacyImporterHost"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FileDerivatives.framework/PlugIns/LegacyImporterHost.appex/Contents/MacOS/LegacyImporterHost`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.app-sandbox`, `com.apple.security.cs.disable-library-validation`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.sbpl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss LegacyImporterHost

Seen it use too much CPU, or know what is missing here? [Open an issue about LegacyImporterHost](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LegacyImporterHost%3A%20&process=LegacyImporterHost) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LegacyImporterHost%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/legacyimporterhost.md)
