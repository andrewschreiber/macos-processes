---
name: "reversetemplated"
summary: "Analyzes content from suggestd to help detect events for Found in Apps."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreSuggestions.framework/Versions/A/Support/reversetemplated"
kind: agent
launchd_labels: ["com.apple.reversetemplated"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# reversetemplated

Analyzes content from suggestd to help detect events for Found in Apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri Suggestions in Calendar, Events Found in Apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about reversetemplated](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22reversetemplated%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=reversetemplated%3A%20&process=reversetemplated) |

## What it does

launchd runs it as an agent for the logged-in user, under the job com.apple.reversetemplated. It is part of Apple's private CoreSuggestions framework.

**History.** Its man page, dated June 26, 2017, has the same description in macOS Mojave and macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.reversetemplated"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreSuggestions.framework/Versions/A/Support/reversetemplated`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Event detection in app content, and so some suggested events in Calendar, would probably stop or become less complete. (inferred)

**Supported way to turn it off.** System Settings \> Siri \> Siri Suggestions & Privacy \> Calendar \> Show Siri Suggestions in application. This turns off suggested events in Calendar. Apple does not say that it stops the process.

## Why it gets busy

- Probably a large amount of new content from suggestd. No source found confirms a specific trigger for the high CPU use that users report. (inferred)

## What you can do

- Turn off Show Siri Suggestions in application for Calendar in System Settings. This may reduce its event work, but Apple does not say that it stops this process. **Risk:** Apple says unconfirmed event suggestions are deleted and the Siri Suggestions calendar is hidden. ([inferred](https://support.apple.com/guide/calendar/iclc121e66ee/mac))

## What it can reach

- **Entitlements:** 4, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.reversetemplated`.
- **Network:** Its entitlements allow outgoing connections, but no source found says to what or why.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.private.assets.accessible-asset-types`, `com.apple.security.exception.mach-lookup.global-name`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.reversetemplated` (agent): `/System/Library/LaunchAgents/com.apple.reversetemplated.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. ["reversetemplated" won't stop running](https://web.archive.org/web/20261118113555/https://discussions.apple.com/thread/253981483) (Apple Community, archived copy): A user reports very high CPU use with no obvious trigger app.
2. [reversetemplated occupying CPU on Macbook…](https://web.archive.org/web/20261118123902/https://discussions.apple.com/thread/254587053) (Apple Community, archived copy): Another user reports high CPU use on a MacBook.
3. [what's the 'reversedtemplate' process ?](https://web.archive.org/web/20261118034406/https://discussions.apple.com/thread/250082967) (Apple Community, archived copy): A user reports more than 2 GB of memory use. A reply corrects the name and quotes the man page.
4. [Reversetemplated process quits](https://web.archive.org/web/20261119081924/https://discussions.apple.com/thread/7887388) (Apple Community, archived copy): An older thread about the process quitting, not high CPU use.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss reversetemplated

Seen it use too much CPU, or know what is missing here? [Open an issue about reversetemplated](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=reversetemplated%3A%20&process=reversetemplated) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22reversetemplated%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/reversetemplated.md)
