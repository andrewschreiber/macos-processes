---
name: "diskspaced"
summary: "Checks free disk space and shows the notifications that your disk is almost full or full."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/StorageManagement.framework/Resources/diskspaced"
kind: agent
launchd_labels: ["com.apple.diskspaced"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diskspaced

Checks free disk space and shows the notifications that your disk is almost full or full.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Disk almost full notifications, Storage settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about diskspaced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskspaced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskspaced%3A%20&process=diskspaced) |

## What it does

A launchd agent in Apple's private StorageManagement framework, it runs as the logged-in user in the app sandbox, with a private Notification Center entitlement. Help output a user posted in the macOS Sierra era listed limits for disk size, free space and purgeable space, and an option, off by default, to check all volumes.

**History.** Users have linked it to disk warnings since macOS Sierra; one posted its log output from August 2017. On Mojave, users reported warnings every few seconds or minutes, which one said 10.14.1 seemed to fix.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskspaced"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StorageManagement.framework/Resources/diskspaced`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The almost full notification may stop, as a user reported on Sierra; another saw no effect on Mojave. ([reported](https://qastack.id/apple/254485/silencing-your-disk-is-almost-full-notification))

## What you can do

- If the warning repeats on a small disk, users lowered its limit to 10 GB with: defaults write com.apple.diskspaced minFreeSpace 10. The agent reads this only at startup. **Risk:** Less warning before the disk fills up. The key is undocumented by Apple, the advice is from the Sierra era, another user believed the key was already gone, and we found no test on current macOS. ([reported](https://qastack.id/apple/254485/silencing-your-disk-is-almost-full-notification))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 6, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.diskspaced`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.notificationcenter-system`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.diskspaced` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.diskspaced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss diskspaced

Seen it use too much CPU, or know what is missing here? [Open an issue about diskspaced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskspaced%3A%20&process=diskspaced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskspaced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskspaced.md)
