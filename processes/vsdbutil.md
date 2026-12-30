---
name: "vsdbutil"
summary: "Checks, turns on or turns off file ownership for a volume, and manages the Mac's database of these settings."
summary_basis: documented
path: "/usr/sbin/vsdbutil"
kind: daemon
launchd_labels: ["com.apple.vsdbutil"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# vsdbutil

Checks, turns on or turns off file ownership for a volume, and manages the Mac's database of these settings.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Ignore ownership on this volume (Finder Get Info), External drives, File permissions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about vsdbutil](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22vsdbutil%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=vsdbutil%3A%20&process=vsdbutil) |

## What it does

macOS also starts this command-line tool as root through its own launchd job, probably with the option that adds all mounted HFS+ and APFS volumes to the database, but this is not confirmed. Apple's man page calls the command deprecated and prefers a volume UUID in fstab.

**History.** The man page is dated December 19, 2001. In 2005 SuperDuper!'s developer reported a malformed volinfo.database on some Macs with Mac OS X Tiger, later attributing it to Migration Assistant.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.vsdbutil"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/vsdbutil`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** Per volume: Finder \> File \> Get Info \> Sharing & Permissions \> Ignore ownership on this volume. Selecting it turns ownership off.

## What you can do

- To check a volume's ownership status, run vsdbutil -c followed by its path, for example /Volumes/Name. **Risk:** Low; only checks the status. ([documented](https://keith.github.io/xcode-man-pages/vsdbutil.8.html))
- If permissions block files on an external disk, select it in Finder, choose File \> Get Info, expand Sharing & Permissions, unlock it, and select Ignore ownership on this volume. **Risk:** All files on that disk count as owned by the current user, so ownership no longer separates users there. ([documented](https://support.apple.com/guide/mac-help/mchlp1204/mac))
- If Ignore ownership keeps turning itself off on a Carbon Copy Cloner destination, re-enable it, then check Don't preserve permissions under Carbon Copy Cloner's Troubleshooting Settings. **Risk:** The backup may not keep the original permissions. One user's article does not clearly confirm that the checkbox alone fixed it. ([reported](https://sixcolors.com/post/2026/03/stop-ghosting-me-when-ignore-ownership-is-ignored/))

## What it can reach

- **Entitlements:** none.

## Files

- `/var/db/volinfo.database`: Volume database. A user report says 00000001 means ownership is honored and 00000000 means it is ignored. ([source](https://sixcolors.com/post/2026/03/stop-ghosting-me-when-ignore-ownership-is-ignored/))

## launchd jobs

- `com.apple.vsdbutil` (daemon): `/System/Library/LaunchDaemons/com.apple.vsdbutil.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Stop ghosting me! When 'Ignore ownership' is ignored](https://sixcolors.com/post/2026/03/stop-ghosting-me-when-ignore-ownership-is-ignored/) (Six Colors, 2026-03-16): Traces why Ignore ownership kept switching off on a backup drive, with database values and a script.
2. [Slowly going insane while waiting for a fix](https://shirt-pocket.com/blog/slowly_going_insane_while_waiting_for_a_fix) (Shirt Pocket Watch, 2005-10-26): A backup developer explains the database format and an old Tiger corruption bug.

## Not known yet

- Result of removing it
- What stops working without it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss vsdbutil

Seen it use too much CPU, or know what is missing here? [Open an issue about vsdbutil](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=vsdbutil%3A%20&process=vsdbutil) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22vsdbutil%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/vsdbutil.md)
