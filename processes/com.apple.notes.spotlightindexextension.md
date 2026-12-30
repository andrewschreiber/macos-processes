---
name: "com.apple.Notes.SpotlightIndexExtension"
summary: "Probably the Notes extension that rebuilds the Spotlight index of your notes when the system asks."
summary_basis: inferred
path: "/System/Applications/Notes.app/Contents/PlugIns/com.apple.Notes.SpotlightIndexExtension.appex/Contents/MacOS/com.apple.Notes.SpotlightIndexExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Notes.SpotlightIndexExtension

Probably the Notes extension that rebuilds the Spotlight index of your notes when the system asks.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Notes, Spotlight |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about com.apple.Notes.SpotlightIndexExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Notes.SpotlightIndexExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Notes.SpotlightIndexExtension%3A%20&process=com.apple.Notes.SpotlightIndexExtension) |

## What it does

It sits inside Notes.app, links CoreSpotlight and the Notes frameworks, and has entitlements for Notes storage and internal Core Spotlight access. It appears to be the extension type Apple documents for reindexing while an app is not running, but no source found names it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Notes.SpotlightIndexExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Notes.app/Contents/PlugIns/com.apple.Notes.SpotlightIndexExtension.appex/Contents/MacOS/com.apple.Notes.SpotlightIndexExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Notes could be missing or outdated in Spotlight results if the index needs a rebuild while Notes is not running. ([inferred](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md))

## Why it gets busy

- Probably when the system asks for a missing or outdated index to be regenerated while Notes is not running, as Apple describes for reindexing extensions in general. ([inferred](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md))
- Possibly after first setup or a software update, when Apple says Spotlight indexes content including notes, without naming this process. ([inferred](https://support.apple.com/en-ca/127550))

## What it can reach

- **Privacy:** Apple lets it use without asking you: photos.
- **Entitlements:** 12, among them private user data (1), protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.Notes`

**Other:** `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.corespotlight.internal`, `com.apple.private.pluginkit.persona`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss com.apple.Notes.SpotlightIndexExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Notes.SpotlightIndexExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Notes.SpotlightIndexExtension%3A%20&process=com.apple.Notes.SpotlightIndexExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Notes.SpotlightIndexExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.notes.spotlightindexextension.md)
