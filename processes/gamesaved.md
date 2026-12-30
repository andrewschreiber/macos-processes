---
name: "gamesaved"
summary: "Probably the background helper for Apple's GameSave framework, which syncs game saves between devices through iCloud Drive."
summary_basis: inferred
path: "/usr/libexec/gamesaved"
kind: agent
launchd_labels: ["com.apple.gamesaved"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# gamesaved

Probably the background helper for Apple's GameSave framework, which syncs game saves between devices through iCloud Drive.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Games that use Apple's GameSave framework, iCloud Drive |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about gamesaved](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gamesaved%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gamesaved%3A%20&process=gamesaved) |

## What it does

It is a launchd agent that runs as the logged-in user and offers the Mach service com.apple.gamesaved. No Apple page found names it; the GameSave link is inferred from its name, its iCloud Drive and file provider frameworks, and its account entitlements, and Apple says GameSave handles save conflicts and offline play, and can save locally when the device is not signed in to iCloud Drive.

**History.** Apple lists GameSave as available from macOS 26.0, but no source found says when gamesaved first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.gamesaved"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/gamesaved`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably cloud sync of saves in games that use GameSave. Games with other save systems may not depend on it. (inferred)

## Why it gets busy

- Probably when a game opens its synced save folder, which Apple says starts a background sync. ([inferred](https://developer.apple.com/documentation/gamesave/gamesavesynceddirectory.md))
- Probably when a game closes its save folder, which Apple says resumes syncing to the cloud. ([inferred](https://developer.apple.com/documentation/gamesave/gamesavesynceddirectory.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: iCloud files.
- **Entitlements:** 16, among them private user data (2), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.gamesaved`.
- **Network:** It has the entitlement for outgoing network connections, but its exact servers are not documented.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.fileprovider.iwork-collaboration-messaging`, `com.apple.private.accounts.allaccounts`, `com.apple.private.librarian.container-proxy`, `com.apple.private.sandbox.profile:embedded`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.ts.tmpdir`, `com.apple.security.ts.ubiquity`, `com.apple.springboard.opensensitiveurl`, `com.apple.usermanagerd.persona.fetch`, `platform-application`

</details>

## launchd jobs

- `com.apple.gamesaved` (agent): `/System/Library/LaunchAgents/com.apple.gamesaved.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [New GameSave API unexpected behavior](https://developer.apple.com/forums/thread/826621) (Apple Developer Forums, 2026-05): Steps that reproduce a GameSave conflict with no versions to resolve, on iOS 26.5. No replies when checked.
2. [New GameSave API fails, "Couldn't communicate with a helper application."](https://developer.apple.com/forums/thread/796549) (Apple Developer Forums, 2025-08): A GameSave helper error on iPhone during the iOS 26 beta. The poster did not see it on Mac.
3. [GameSaveSyncedDirectory](https://developer.apple.com/documentation/gamesave/gamesavesynceddirectory.md) (Apple Developer Documentation): Explains when a game's save folder syncs, pauses and resumes, without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss gamesaved

Seen it use too much CPU, or know what is missing here? [Open an issue about gamesaved](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gamesaved%3A%20&process=gamesaved) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gamesaved%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gamesaved.md)
