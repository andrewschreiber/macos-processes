---
name: "SafariWidgetExtension"
summary: "Probably supplies the content of Safari's own Mac widgets, such as those on the desktop or in Notification Center."
summary_basis: inferred
path: "/System/Volumes/Preboot/Cryptexes/App/System/Applications/Safari.app/Contents/Extensions/SafariWidgetExtension.appex/Contents/MacOS/SafariWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafariWidgetExtension

Probably supplies the content of Safari's own Mac widgets, such as those on the desktop or in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Safari, Desktop and Notification Center widgets |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about SafariWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariWidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariWidgetExtension%3A%20&process=SafariWidgetExtension) |

## What it does

This sandboxed app extension inside Safari.app links WidgetKit and SwiftUI, and its entitlements include a private one for Safari's protected storage and a read-only exception for certain home folder paths. This suggests that it reads Safari data to draw widgets, but no Apple page found describes it or says which widgets it provides.

**History.** A user's list of macOS 26 extensions includes com.apple.Safari.SafariWidgetExtension; no source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Safari.SafariWidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Volumes/Preboot/Cryptexes/App/System/Applications/Safari.app/Contents/Extensions/SafariWidgetExtension.appex/Contents/MacOS/SafariWidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1.61 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Safari's widgets would probably stop updating or show no content. (inferred)

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Other:** `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`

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

## Discuss SafariWidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about SafariWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariWidgetExtension%3A%20&process=SafariWidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariWidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/safariwidgetextension.md)
