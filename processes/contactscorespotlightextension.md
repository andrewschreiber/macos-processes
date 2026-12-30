---
name: "ContactsCoreSpotlightExtension"
summary: "Probably adds your contacts to the Core Spotlight index, and rebuilds those entries on system request, so Spotlight finds people."
summary_basis: inferred
path: "/System/Library/Frameworks/Contacts.framework/PlugIns/ContactsCoreSpotlightExtension.appex/Contents/MacOS/ContactsCoreSpotlightExtension"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ContactsCoreSpotlightExtension

Probably adds your contacts to the Core Spotlight index, and rebuilds those entries on system request, so Spotlight finds people.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Contacts, Spotlight |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about ContactsCoreSpotlightExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContactsCoreSpotlightExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContactsCoreSpotlightExtension%3A%20&process=ContactsCoreSpotlightExtension) |

## What it does

It is a sandboxed app extension inside Apple's Contacts framework, not the Contacts app, and holds private entitlements for Contacts and Core Spotlight, both of which it links. No source found names it as the reindexing extension for contacts.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.contacts.ContactsCoreSpotlightExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Contacts.framework/PlugIns/ContactsCoreSpotlightExtension.appex/Contents/MacOS/ContactsCoreSpotlightExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Contacts in Spotlight results could be missing or outdated. Search inside Contacts may be unaffected, as one test found it does not directly involve Core Spotlight. ([inferred](https://eclecticlight.co/2026/07/08/core-spotlight-in-action-notes-and-contacts/))

## Why it gets busy

- Probably when the system asks to reindex contacts because the index is missing or outdated, Apple's general trigger for reindexing extensions. ([inferred](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 9, among them private user data (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`

**Other:** `com.apple.developer.auto-elect-plugin`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.corespotlight.bundleid`, `com.apple.security.app-sandbox`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Regenerating your app’s indexes on demand](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md) (Apple Developer): Apple explains when the system runs a reindexing extension. It covers the general type and does not name this process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ContactsCoreSpotlightExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about ContactsCoreSpotlightExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContactsCoreSpotlightExtension%3A%20&process=ContactsCoreSpotlightExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContactsCoreSpotlightExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/contactscorespotlightextension.md)
