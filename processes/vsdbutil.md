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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/vsdbutil)

## What you can do

- To check a volume's ownership status, run vsdbutil -c followed by its path, for example /Volumes/Name. **Risk:** Low; only checks the status. ([keith.github.io](https://keith.github.io/xcode-man-pages/vsdbutil.8.html), documented)
- If permissions block files on an external disk, select it in Finder, choose File \> Get Info, expand Sharing & Permissions, unlock it, and select Ignore ownership on this volume. **Risk:** All files on that disk count as owned by the current user, so ownership no longer separates users there. ([support.apple.com](https://support.apple.com/guide/mac-help/mchlp1204/mac), documented)
- If Ignore ownership keeps turning itself off on a Carbon Copy Cloner destination, re-enable it, then check Don't preserve permissions under Carbon Copy Cloner's Troubleshooting Settings. **Risk:** The backup may not keep the original permissions. One user's article does not clearly confirm that the checkbox alone fixed it. ([sixcolors.com](https://sixcolors.com/post/2026/03/stop-ghosting-me-when-ignore-ownership-is-ignored/), reported)

## Is vsdbutil a virus?

The genuine vsdbutil is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.vsdbutil"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/vsdbutil`.

## Can I disable vsdbutil?

**Supported way to turn it off.** Per volume: Finder \> File \> Get Info \> Sharing & Permissions \> Ignore ownership on this volume. Selecting it turns ownership off.

## What does vsdbutil do?

macOS also starts this command-line tool as root through its own launchd job, probably with the option that adds all mounted HFS+ and APFS volumes to the database, but this is not confirmed. Apple's man page calls the command deprecated and prefers a volume UUID in fstab.

**Starts.** Restarted under conditions.

**Connected with.** Ignore ownership on this volume (Finder Get Info), External drives, File permissions.

**History.** The man page is dated December 19, 2001. In 2005 SuperDuper!'s developer reported a malformed volinfo.database on some Macs with Mac OS X Tiger, later attributing it to Migration Assistant.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.

## Files

- `/var/db/volinfo.database`: Volume database. A user report says 00000001 means ownership is honored and 00000000 means it is ignored. ([source](https://sixcolors.com/post/2026/03/stop-ghosting-me-when-ignore-ownership-is-ignored/))

## launchd jobs

- `com.apple.vsdbutil` (daemon): `/System/Library/LaunchDaemons/com.apple.vsdbutil.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Stop ghosting me! When 'Ignore ownership' is ignored](https://sixcolors.com/post/2026/03/stop-ghosting-me-when-ignore-ownership-is-ignored/) (Six Colors, 2026-03-16): Traces why Ignore ownership kept switching off on a backup drive, with database values and a script.
2. [Slowly going insane while waiting for a fix](https://shirt-pocket.com/blog/slowly_going_insane_while_waiting_for_a_fix) (Shirt Pocket Watch, 2005-10-26): A backup developer explains the database format and an old Tiger corruption bug.

## What is missing

Why it gets busy, how to tell normal work from a problem, what stops working without it, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about vsdbutil](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=vsdbutil%3A%20&process=vsdbutil) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22vsdbutil%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
