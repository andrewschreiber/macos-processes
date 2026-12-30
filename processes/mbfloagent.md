---
name: "mbfloagent"
summary: "Setup Assistant helper that runs Apple's First Login Optimization plug-ins as the user who is logging in."
summary_basis: documented
path: "/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbfloagent"
kind: agent
launchd_labels: ["com.apple.mbfloagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mbfloagent

Setup Assistant helper that runs Apple's First Login Optimization plug-ins as the user who is logging in.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Setup Assistant, First login to a user account, Photos library upgrade |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mbfloagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbfloagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbfloagent%3A%20&process=mbfloagent) |

## What it does

This launch agent is stored inside Setup Assistant.app, and Apple's man page says it is not meant to be invoked directly. Its entitlements cover Photos library upgrades and write access for the photo library migration utility, which suggests it helps prepare photo libraries, but the man page does not list the plug-ins.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbfloagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbfloagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- First Login Optimization plug-ins probably would not run for that user. (inferred)

## Why it gets busy

- Setup Assistant runs First Login Optimization plug-ins for the user. ([documented](https://manp.gs/mac/8/mbfloagent))
- Probably the upgrade of an older photo library, which its entitlements allow. (inferred)

## What you can do

- If iPhoto says mbfloagent is using the library and asks you to quit it, restart the Mac, then reopen the library. One user in the OS X El Capitan era said this worked. **Risk:** Unsaved work in open apps can be lost. A library upgrade that is still running would be interrupted. ([reported](https://web.archive.org/web/20261119113713/https://discussions.apple.com/thread/7331341), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: photos.
- **Entitlements:** 4, among them private user data (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mbfloagent`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.photos.allowlibraryupgrade`, `com.apple.private.tcc.allow`

**Other:** `com.apple.private.photolibrarymigrationutility.write-access`, `com.apple.private.security.storage-exempt.heritable`

</details>

## launchd jobs

- `com.apple.mbfloagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.mbfloagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mbfloagent?](https://web.archive.org/web/20261119113713/https://discussions.apple.com/thread/7331341) (Apple Community, archived copy): Users whose iPhoto library was reported as in use by mbfloagent, and the restart that cleared it.
2. [mbfloagent wants to make changes](https://web.archive.org/web/20261118111121/https://discussions.apple.com/thread/253610941) (Apple Community, archived copy): A user saw an mbfloagent permission prompt after a Safari and Big Sur update; no definitive answer.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss mbfloagent

Seen it use too much CPU, or know what is missing here? [Open an issue about mbfloagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbfloagent%3A%20&process=mbfloagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbfloagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mbfloagent.md)
