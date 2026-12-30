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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about languageassetd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22languageassetd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=languageassetd%3A%20&process=languageassetd) |

## What it does

This sandboxed launchd agent runs as the logged-in user, links MobileAsset, CoreText and InternationalSupport, and has an entitlement naming the asset types it may access. Which assets it requests, and when, is not publicly documented.

**History.** A copy of the Apple Internals list posted in October 2022 already names it; the release that introduced it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.languageassetd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/languageassetd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.languageassetd`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.assets.accessible-asset-types`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.languageassetd` (agent): `/System/Library/LaunchAgents/com.apple.languageassetd.plist`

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

## Discuss languageassetd

Seen it use too much CPU, or know what is missing here? [Open an issue about languageassetd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=languageassetd%3A%20&process=languageassetd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22languageassetd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/languageassetd.md)
