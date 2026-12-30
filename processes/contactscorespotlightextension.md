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

macOS 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/contactscorespotlightextension)

## Why it gets busy

- Probably when the system asks to reindex contacts because the index is missing or outdated, Apple's general trigger for reindexing extensions. ([developer.apple.com](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md), inferred)

## Is ContactsCoreSpotlightExtension a virus?

The genuine ContactsCoreSpotlightExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.contacts.ContactsCoreSpotlightExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Contacts.framework/PlugIns/ContactsCoreSpotlightExtension.appex/Contents/MacOS/ContactsCoreSpotlightExtension`.

## Can I disable ContactsCoreSpotlightExtension?

- Contacts in Spotlight results could be missing or outdated. Search inside Contacts may be unaffected, as one test found it does not directly involve Core Spotlight. ([eclecticlight.co](https://eclecticlight.co/2026/07/08/core-spotlight-in-action-notes-and-contacts/), inferred)

## What does ContactsCoreSpotlightExtension do?

It is a sandboxed app extension inside Apple's Contacts framework, not the Contacts app, and holds private entitlements for Contacts and Core Spotlight, both of which it links. No source found names it as the reindexing extension for contacts.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Contacts, Spotlight.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 9, among them private user data (2). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`

**Other**

- `com.apple.developer.auto-elect-plugin`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.corespotlight.bundleid`
- `com.apple.security.app-sandbox`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Regenerating your app’s indexes on demand](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md) (Apple Developer): Apple explains when the system runs a reindexing extension. It covers the general type and does not name this process.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ContactsCoreSpotlightExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContactsCoreSpotlightExtension%3A%20&process=ContactsCoreSpotlightExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContactsCoreSpotlightExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
