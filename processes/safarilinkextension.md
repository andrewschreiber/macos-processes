---
name: "SafariLinkExtension"
summary: "Probably runs Safari actions built with App Intents, Apple's framework for Shortcuts, Siri and Spotlight actions; Apple does not document it."
summary_basis: inferred
path: "/System/Volumes/Preboot/Cryptexes/App/System/Applications/Safari.app/Contents/Extensions/SafariLinkExtension.appex/Contents/MacOS/SafariLinkExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafariLinkExtension

Probably runs Safari actions built with App Intents, Apple's framework for Shortcuts, Siri and Spotlight actions; Apple does not document it.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Safari |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SafariLinkExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariLinkExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariLinkExtension%3A%20&process=SafariLinkExtension) |

## What it does

This sandboxed app extension inside Safari.app links Apple's AppIntents framework and the private SafariSwift framework. Its entitlements cover Safari's protected storage and the Safari bookmarks sync agent, so its actions, which are not known, may involve bookmarks or other Safari data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Safari.SafariLinkExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Volumes/Preboot/Cryptexes/App/System/Applications/Safari.app/Contents/Extensions/SafariLinkExtension.appex/Contents/MacOS/SafariLinkExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.25 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 8, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, but which servers it contacts, if any, is not known.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.safari.can-use-bookmarks-sync-agent`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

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
- Its files on disk

## Discuss SafariLinkExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about SafariLinkExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariLinkExtension%3A%20&process=SafariLinkExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariLinkExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/safarilinkextension.md)
