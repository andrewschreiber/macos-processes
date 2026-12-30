---
name: "corespotlightd"
summary: "Probably maintains and searches the Core Spotlight indexes, where apps such as Notes store their own content for Spotlight."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/corespotlightd"
kind: agent
launchd_labels: ["com.apple.corespotlightd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corespotlightd

Probably maintains and searches the Core Spotlight indexes, where apps such as Notes store their own content for Spotlight.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/corespotlightd)

## Why is corespotlightd using so much CPU?

- Editing a large Pages document in iCloud Drive. The Six Colors author saw it re-indexed on every save, with heavy CPU use. ([sixcolors.com](https://sixcolors.com/post/2026/06/spotlight-and-icloud-drive-headbang-in-the-cpu-mosh-pit/), reported)
- Working in a document with a very large number of past edits. One user stopped it by working in a Finder copy. ([mjtsai.com](https://mjtsai.com/blog/2025/12/02/runaway-spotlight-with-pages-document-on-icloud-drive/), reported)
- The system asks an app to regenerate a missing or outdated index, which probably adds work for corespotlightd. ([developer.apple.com](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md), inferred)

## What you can do

- Move a large iCloud Drive Pages document to a local folder that does not sync while you edit it. **Risk:** The file does not sync to your other devices while outside iCloud Drive. ([sixcolors.com](https://sixcolors.com/post/2026/06/spotlight-and-icloud-drive-headbang-in-the-cpu-mosh-pit/), reported)
- Duplicate the long-used document in Finder and work in the copy. **Risk:** The copy may not carry the original's saved versions, so keep the original until you are sure. ([mjtsai.com](https://mjtsai.com/blog/2025/12/02/runaway-spotlight-with-pages-document-on-icloud-drive/), reported)
- In System Settings \> Spotlight, turn off Show Related Content and Help Apple Improve Search. One Macworld writer on macOS 26.1 saw the load drop, and it stayed low after turning both on again. **Risk:** Related content may not appear in searches while the first switch is off. One person's result. ([macworld.com](https://www.macworld.com/article/2999630/macos-tahoe-freezing-crashing-macbook-pro-fix.html), reported)
- Last resort: turn indexing off with mdutil, delete ~/Library/Metadata/CoreSpotlight, restart, and turn indexing on again. This only delayed the problem for the Six Colors author. **Risk:** Deletes all your apps' search indexes. Results can be missing until apps index again, and rebuilding adds load. Back up first. ([sixcolors.com](https://sixcolors.com/post/2026/06/spotlight-and-icloud-drive-headbang-in-the-cpu-mosh-pit/), reported)

## Is corespotlightd a virus?

The genuine corespotlightd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.corespotlightd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/corespotlightd`.

## Can I disable corespotlightd?

- Notes content may be missing or outdated in Spotlight. Log entries show corespotlightd involved when a note is saved. ([eclecticlight.co](https://eclecticlight.co/2026/07/08/core-spotlight-in-action-notes-and-contacts/), inferred)
- Other content that apps add through Core Spotlight may also be missing or outdated. ([developer.apple.com](https://developer.apple.com/documentation/corespotlight.md), inferred)

## What does corespotlightd do?

Each app decides what to index, separately from the regular Spotlight file index at the root of each volume; Howard Oakley of The Eclectic Light Company thinks corespotlightd likely carries out system requests to rebuild a missing or outdated index. It runs as a launchd agent for the logged-in user, not as a system-wide daemon.

**Starts.** On demand.

**Connected with.** Spotlight search, Search in Notes, App content in Spotlight results, Pages documents in iCloud Drive.

**History.** The Core Spotlight framework debuted in iOS 9 in 2015 and reached the Mac with macOS High Sierra two years later, according to The Eclectic Light Company.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 19 MB |
| CPU time, idle desktop | 0.65 s in 30 minutes, 24.96 s in the first hour after startup |
| Wakeups, idle desktop | 11 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 50, among them private user data (4), protected system storage (1), credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.MobileAsset.SpotlightResources`, `com.apple.corespotlightd.cachedelete`, `com.apple.spotlight.IndexAgent`, `com.apple.spotlight.IndexDelegateAgent`, `com.apple.spotlight.SearchAgent`.

<details><summary>All 50 entitlements</summary>

**Private user data**

- `com.apple.private.photos.library.deleted`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.spotlight`

**Credentials and keys**

- `com.apple.keystore.allow.background-processing-assertions`
- `com.apple.keystore.lockassertion`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.apfs.unlock`
- `com.apple.appprotectiond.guard.access`
- `com.apple.appprotectiond.read.access`
- `com.apple.coreduetd.allow`
- `com.apple.diagnosticpipeline.request`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.extensionkit.host.extension-point-identifiers`
- `com.apple.fileprovider.enumerate`
- `com.apple.frontboard.launchapplications`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.corespotlight.sender`
- `com.apple.private.corespotlight.skgupdater`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.memory.ownership_transfer`
- `com.apple.private.metadata.exattrs`
- `com.apple.private.persona.read`
- `com.apple.private.roots-installed-read-only`
- `com.apple.private.spotlight.mecard.provider`
- `com.apple.private.suggestions`
- `com.apple.proactive.PersonalizationPortrait.Contact`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.symptom_diagnostics.report`
- `com.apple.trial.client`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.usermanagerd.persona.observer`

</details>

## Files

- `~/Library/Metadata/CoreSpotlight`: This user's Core Spotlight indexes, each of which can have a protection class that encrypts it. ([source](https://eclecticlight.co/2026/07/04/spotlight-and-core-spotlight-are-different/))

## launchd jobs

- `com.apple.corespotlightd` (agent): `/System/Library/LaunchAgents/com.apple.corespotlightd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Core Spotlight in action: Notes and Contacts](https://eclecticlight.co/2026/07/08/core-spotlight-in-action-notes-and-contacts/) (The Eclectic Light Company, 2026-07-08): Uses macOS 26.5.2 log entries to show that Notes uses the process and Contacts seems not to.
2. [Spotlight and iCloud Drive headbang in the CPU mosh pit](https://sixcolors.com/post/2026/06/spotlight-and-icloud-drive-headbang-in-the-cpu-mosh-pit/) (Six Colors, 2026-06-15): Traces one case from the usual index reset to a single iCloud Pages file.
3. [Runaway Spotlight With Pages Document on iCloud Drive](https://mjtsai.com/blog/2025/12/02/runaway-spotlight-with-pages-document-on-icloud-drive/) (Michael Tsai, 2025-12-02): Collects many users' reports and workarounds, with more in the comments.
4. [macOS Tahoe freezing and crashing on a MacBook Pro: a fix](https://www.macworld.com/article/2999630/macos-tahoe-freezing-crashing-macbook-pro-fix.html) (Macworld, 2025-12-19): First-hand account of macOS 26.1 freezes that stopped after changing two Spotlight switches.
5. [Spotlight and Core Spotlight are different](https://eclecticlight.co/2026/07/04/spotlight-and-core-spotlight-are-different/) (The Eclectic Light Company, 2026-07-04): Explains why repairs for the regular Spotlight index are unlikely to fix Core Spotlight problems.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about corespotlightd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corespotlightd%3A%20&process=corespotlightd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corespotlightd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
