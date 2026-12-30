---
name: "contentlinkingd"
summary: "Probably links notes to the webpages or app content they refer to, including the Quick Note reminder on returning."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/Synapse.framework/Support/contentlinkingd"
kind: agent
launchd_labels: ["com.apple.synapse.contentlinkingd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# contentlinkingd

Probably links notes to the webpages or app content they refer to, including the Quick Note reminder on returning.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as mobile

[Web page with charts](https://usesour.com/docs/macos/contentlinkingd)

## Is contentlinkingd a virus?

The genuine contentlinkingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.synapse.contentlinkingd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Synapse.framework/Support/contentlinkingd`.

## Can I disable contentlinkingd?

- Probably the Quick Note thumbnail on returning to linked content, and adding webpage or app links to a Quick Note. ([support.apple.com](https://support.apple.com/guide/notes/create-a-quick-note-apdf028f7034/mac), inferred)

## What does contentlinkingd do?

This launchd agent in Apple's private Synapse framework has Mach services for adding link context, backlinks, backlink indicator usage, Notes activation and document workflows, and entitlements to look up the current user activity, search Spotlight internally and present system notes. Apple has no man page for it, so its exact duties are inferred from these names.

**Starts.** On demand.

**Connected with.** Quick Note, Notes, Links to webpages and app content in notes.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`.
- **Entitlements:** 21, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.synapse.DocumentWorkflowsService`, `com.apple.synapse.add-link-context-service`, `com.apple.synapse.backlink-indicator-usage`.
- **Network:** Its entitlements allow outgoing connections; which servers it contacts, and why, is not known yet.

<details><summary>All 21 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.MobileDocuments`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.private.coreservices.cangetcurrentactivityinfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.metadata.exattrs`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.power-assertions`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.springboard.remote-alert`
- `com.apple.springboard.systemNotesPresentation`
- `com.apple.synapse.allowBacklinkIndicatorRequests`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.synapse.contentlinkingd` (agent): `/System/Library/LaunchAgents/com.apple.synapse.contentlinkingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about contentlinkingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=contentlinkingd%3A%20&process=contentlinkingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22contentlinkingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
