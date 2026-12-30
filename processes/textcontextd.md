---
name: "textcontextd"
summary: "Probably gathers personal context, such as contacts and Spotlight results, for Apple's text and Apple Intelligence features; Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/textcontextd"
kind: agent
launchd_labels: ["com.apple.textcontextd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# textcontextd

Probably gathers personal context, such as contacts and Spotlight results, for Apple's text and Apple Intelligence features; Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Intelligence |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about textcontextd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22textcontextd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=textcontextd%3A%20&process=textcontextd) |

## What it does

This per-user launchd agent offers Mach services named for personal context, personalization and a "raw assortment", and links Apple's private Archetype and ArchetypeEngine frameworks. Its entitlements refer to contacts, recent contacts, Spotlight indexes, Biome data, significant locations and generative search, which suggests what data it may use but does not show what it does with it.

**History.** A third-party comparison of launchd jobs reports that com.apple.textcontextd is new in macOS 27.0, with no job file in macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Archetype.textcontextd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/textcontextd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, photos.
- **Entitlements:** 23, among them private user data (3), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.Archetype.personalContext`, `com.apple.textcontextd`, `com.apple.textcontextd.PersonalizationService`, `com.apple.textcontextd.RawAssortmentService`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.accessibility.api`, `com.apple.application-identifier`, `com.apple.corespotlight.managedindex.unsandboxed`, `com.apple.corespotlight.privateindex.unsandboxed`, `com.apple.locationd.effective_bundle`, `com.apple.private.applemediaservices`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.corerecents`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.generativesearch.client.search`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.security.application-groups`, `com.apple.spotlight.entitledattributes`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.textcontextd` (agent): `/System/Library/LaunchAgents/com.apple.Archetype.textcontextd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [feat: 11 macOS 27 labels in their sections (0.14.0)](https://github.com/OleksandrKrupko/mac-os-debloat/pull/30) (GitHub, 2026-10-12): Lists the job as new in macOS 27.0 and reports group tests in virtual machines, none specific to textcontextd.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss textcontextd

Seen it use too much CPU, or know what is missing here? [Open an issue about textcontextd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=textcontextd%3A%20&process=textcontextd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22textcontextd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/textcontextd.md)
