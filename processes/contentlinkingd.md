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

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | Quick Note, Notes, Links to webpages and app content in notes |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about contentlinkingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22contentlinkingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=contentlinkingd%3A%20&process=contentlinkingd) |

## What it does

This launchd agent in Apple's private Synapse framework has Mach services for adding link context, backlinks, backlink indicator usage, Notes activation and document workflows, and entitlements to look up the current user activity, search Spotlight internally and present system notes. Apple has no man page for it, so its exact duties are inferred from these names.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.synapse.contentlinkingd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Synapse.framework/Support/contentlinkingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the Quick Note thumbnail on returning to linked content, and adding webpage or app links to a Quick Note. ([inferred](https://support.apple.com/guide/notes/create-a-quick-note-apdf028f7034/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`.
- **Entitlements:** 21, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.synapse.DocumentWorkflowsService`, `com.apple.synapse.add-link-context-service`, `com.apple.synapse.backlink-indicator-usage`.
- **Network:** Its entitlements allow outgoing connections; which servers it contacts, and why, is not known yet.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.MobileDocuments`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.private.coreservices.cangetcurrentactivityinfo`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.metadata.exattrs`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.power-assertions`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.remote-alert`, `com.apple.springboard.systemNotesPresentation`, `com.apple.synapse.allowBacklinkIndicatorRequests`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.synapse.contentlinkingd` (agent): `/System/Library/LaunchAgents/com.apple.synapse.contentlinkingd.plist`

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
- Its files on disk

## Discuss contentlinkingd

Seen it use too much CPU, or know what is missing here? [Open an issue about contentlinkingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=contentlinkingd%3A%20&process=contentlinkingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22contentlinkingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/contentlinkingd.md)
