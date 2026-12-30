---
name: "languageassetd"
summary: "Handles language-dependent assets, such as fonts, dictionaries and linguistic data, that macOS downloads on demand."
summary_basis: reported
path: "/usr/libexec/languageassetd"
kind: agent
launchd_labels: ["com.apple.languageassetd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# languageassetd

Handles language-dependent assets, such as fonts, dictionaries and linguistic data, that macOS downloads on demand.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/languageassetd)

## Is languageassetd a virus?

The genuine languageassetd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.languageassetd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/languageassetd`.

## What does languageassetd do?

This sandboxed launchd agent runs as the logged-in user, links MobileAsset, CoreText and InternationalSupport, and has an entitlement naming the asset types it may access. Which assets it requests, and when, is not publicly documented.

**Starts.** On demand.

**History.** A copy of the Apple Internals list posted in October 2022 already names it; the release that introduced it is not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.languageassetd`.

<details><summary>All 5 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.languageassetd` (agent): `/System/Library/LaunchAgents/com.apple.languageassetd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about languageassetd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=languageassetd%3A%20&process=languageassetd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22languageassetd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
