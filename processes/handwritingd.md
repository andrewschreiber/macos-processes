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

macOS 13, 15, 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/handwritingd)

## Is handwritingd a virus?

The genuine handwritingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.handwritingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/handwritingd`.

## What does handwritingd do?

This launchd daemon runs as root, offers three Mach services with names ending in remoterecognition, pksettings and pkanalytics, and links Apple's CoreHandwriting, LanguageModeling, Lexicon and TextInput frameworks. Its entitlements cover the Neural Engine, the model catalog, text replacements, and personalization data about contacts, events and named entities, which suggests on-device recognition helped by personal vocabulary, but no source found confirms that or says which apps use it.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 15, 26, 27. Not in 14
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 22. They show what it may do, not what it does.
- **Mach services:** `com.apple.handwritingd.pkanalytics`, `com.apple.handwritingd.pksettings`, `com.apple.handwritingd.remoterecognition`.

<details><summary>All 22 entitlements</summary>

**Other**

- `com.apple.PerfPowerServices.data-donation`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.developer.hardened-process`
- `com.apple.keyboardservices.textreplacement.allow`
- `com.apple.modelcatalog.full-access`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.proactive.PersonalizationPortrait.Connections`
- `com.apple.proactive.PersonalizationPortrait.Contact`
- `com.apple.proactive.PersonalizationPortrait.Event`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.proactive.PersonalizationPortrait.QuickType`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.springboard.opensensitiveurl`
- `platform-application`

</details>

## launchd jobs

- `com.apple.handwritingd` (daemon): `/System/Library/LaunchDaemons/com.apple.handwritingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about handwritingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=handwritingd%3A%20&process=handwritingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22handwritingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
