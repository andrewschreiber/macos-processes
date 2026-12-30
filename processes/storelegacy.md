---
name: "storelegacy"
summary: "Handles at least part of Mac App Store receipt renewal. Its log messages appear when macOS tries and fails to renew the receipt of an installed app."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storelegacy"
kind: agent
launchd_labels: ["com.apple.storelegacy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# storelegacy

Handles at least part of Mac App Store receipt renewal. Its log messages appear when macOS tries and fails to renew the receipt of an installed app.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Mac App Store, Mac App Store app receipts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about storelegacy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storelegacy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storelegacy%3A%20&process=storelegacy) |

## What it does

It is a per-user launchd agent inside Apple's private CommerceKit framework and offers the Mach service com.apple.storeagent-xpc. Apple has no man page for it, and its full set of duties is not known.

**History.** The first release with it is not known, but a developer post from December 2021 quotes its log messages.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.storelegacy"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storelegacy`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Renewal of an invalid receipt would probably fail. A developer reports that macOS can then say the app is damaged and must be downloaded again. ([inferred](https://ohanaware.com/blog/202151/Mac-App-Store-Receipt-Validation.html))

## Why it gets busy

- A Mac App Store app finds its receipt invalid and exits with status 173, so macOS tries to renew the receipt. ([reported](https://ohanaware.com/blog/202151/Mac-App-Store-Receipt-Validation.html))

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.storeagent-xpc`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.applemediaservices`, `com.apple.private.appstored`, `com.apple.private.domain-extension`, `com.apple.private.storedownloadd.customdownloadpath`, `com.apple.storekit.client-override`

</details>

## launchd jobs

- `com.apple.storelegacy` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.storelegacy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mac App Store Receipt Validation](https://ohanaware.com/blog/202151/Mac-App-Store-Receipt-Validation.html) (ohanaware.com, 2021-12-18): A developer connects the damaged app message to a failed receipt renewal and shows the log entry.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss storelegacy

Seen it use too much CPU, or know what is missing here? [Open an issue about storelegacy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storelegacy%3A%20&process=storelegacy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storelegacy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storelegacy.md)
