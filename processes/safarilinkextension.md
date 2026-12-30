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

macOS 13 to 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/safarilinkextension)

## Is SafariLinkExtension a virus?

The genuine SafariLinkExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Safari.SafariLinkExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Volumes/Preboot/Cryptexes/App/System/Applications/Safari.app/Contents/Extensions/SafariLinkExtension.appex/Contents/MacOS/SafariLinkExtension`.

## What does SafariLinkExtension do?

This sandboxed app extension inside Safari.app links Apple's AppIntents framework and the private SafariSwift framework. Its entitlements cover Safari's protected storage and the Safari bookmarks sync agent, so its actions, which are not known, may involve bookmarks or other Safari data.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Safari.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.25 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 8, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, but which servers it contacts, if any, is not known.

<details><summary>All 8 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.Safari`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.private.appintents-bundle-absolute-paths`
- `com.apple.private.safari.can-use-bookmarks-sync-agent`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SafariLinkExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariLinkExtension%3A%20&process=SafariLinkExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariLinkExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
