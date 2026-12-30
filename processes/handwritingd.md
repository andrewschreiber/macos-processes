---
name: "handwritingd"
summary: "Probably recognizes handwriting for other Apple software; Apple does not appear to document it."
summary_basis: inferred
path: "/usr/libexec/handwritingd"
kind: daemon
launchd_labels: ["com.apple.handwritingd"]
macos_versions: ["13","15","26","27"]
macos_versions_without: ["14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# handwritingd

Probably recognizes handwriting for other Apple software; Apple does not appear to document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 15, 26, 27. Not in 14 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about handwritingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22handwritingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=handwritingd%3A%20&process=handwritingd) |

## What it does

This launchd daemon runs as root, offers three Mach services with names ending in remoterecognition, pksettings and pkanalytics, and links Apple's CoreHandwriting, LanguageModeling, Lexicon and TextInput frameworks. Its entitlements cover the Neural Engine, the model catalog, text replacements, and personalization data about contacts, events and named entities, which suggests on-device recognition helped by personal vocabulary, but no source found confirms that or says which apps use it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.handwritingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/handwritingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 22. They show what it may do, not what it does.
- **Mach services:** `com.apple.handwritingd.pkanalytics`, `com.apple.handwritingd.pksettings`, `com.apple.handwritingd.remoterecognition`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.aned.private.ANEAccess.allow`, `com.apple.developer.hardened-process`, `com.apple.keyboardservices.textreplacement.allow`, `com.apple.modelcatalog.full-access`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.restricted-application-groups`, `com.apple.proactive.PersonalizationPortrait.Connections`, `com.apple.proactive.PersonalizationPortrait.Contact`, `com.apple.proactive.PersonalizationPortrait.Event`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.proactive.PersonalizationPortrait.QuickType`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.springboard.opensensitiveurl`, `platform-application`

</details>

## launchd jobs

- `com.apple.handwritingd` (daemon): `/System/Library/LaunchDaemons/com.apple.handwritingd.plist`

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
- What it connects to
- Its files on disk

## Discuss handwritingd

Seen it use too much CPU, or know what is missing here? [Open an issue about handwritingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=handwritingd%3A%20&process=handwritingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22handwritingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/handwritingd.md)
