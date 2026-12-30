---
name: "dirhelper"
summary: "Creates special system directories that users lack permission to create, and reportedly deletes old temporary files under /var/folders daily."
summary_basis: reported
path: "/usr/libexec/dirhelper"
kind: daemon
launchd_labels: ["com.apple.bsd.dirhelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dirhelper

Creates special system directories that users lack permission to create, and reportedly deletes old temporary files under /var/folders daily.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | Per-user temporary folder ($TMPDIR), Temporary files under /var/folders |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about dirhelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dirhelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dirhelper%3A%20&process=dirhelper) |

## What it does

Apple's man page says launchd starts it with root privileges and that it should not be run by hand.

**History.** Its man page is dated November 1, 2006. An article first written in 2014 about Mac OS X 10.9 already describes the 3:35 AM run and 3-day limit.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dirhelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dirhelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Programs would probably not get the special directories that need root privileges to create. (inferred)
- Old per-user temporary files would probably pile up without the daily cleanup. (inferred)

## Why it gets busy

- The scheduled 03:35 cleanup of old per-user temporary files. ([reported](https://github.com/getpaseo/paseo/issues/2592))

**Normal or not?** It starts on demand and exits by itself after a period of inactivity, according to its man page. Seeing it appear and disappear is expected.

## What you can do

- If files vanish from $TMPDIR after about three days, keep them in the app's own data folder, as the Paseo project did to fix its lost images. **Risk:** The app must delete old files itself. ([reported](https://github.com/getpaseo/paseo/issues/2592))
- If a command line tool keeps long-lived work in $TMPDIR, start it with TMPDIR set to a durable folder. **Risk:** All the tool's temporary data goes there and can pile up. ([reported](https://github.com/developing-today/code/issues/1862))
- For a Mac app packed with PyInstaller, avoid --onefile, which unpacks the program into the temporary folder, where files can be removed while the app runs. **Risk:** The app ships as a folder, not one file. ([reported](https://pyinstaller.narkive.com/JO1pAoXj/mac-osx-s-dirhelper-deletes-files-from-frozen-bins-while-the-app-is-running))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 4, among them private user data (1), protected system storage (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.bsd.dirhelper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.TemporaryItems`, `com.apple.private.security.storage.Trash`, `com.apple.rootless.storage.folders`

</details>

## Files

- `/private/var/folders/*/T`: Per-user temporary folders. Files not accessed in 3 days are reportedly deleted. ([source](https://github.com/developing-today/code/issues/1862))
- `/System/Library/LaunchDaemons/com.apple.bsd.dirhelper.plist`: Its launchd job. Users report a 03:35 schedule and CLEAN\_FILES\_OLDER\_THAN\_DAYS set to 3. ([source](https://github.com/getpaseo/paseo/issues/2592))

## launchd jobs

- `com.apple.bsd.dirhelper` (daemon): `/System/Library/LaunchDaemons/com.apple.bsd.dirhelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What is "/var/folders"?](http://www.magnusviri.com/Mac/what-is-var-folders.html) (Magnusviri, 2014-02-12): Explains the /var/folders layout and traces the cleanup to Apple's published source.
2. [bug: the daemon writes agent images into a temp dir macOS deletes after 3 days](https://github.com/getpaseo/paseo/issues/2592) (GitHub, 2026-07-29): Shows the launchd schedule from a real Mac and how one app stopped losing files.
3. [\[PyInstaller\] Mac OSX's dirhelper deletes files from pyinstaller frozen bins while the app is running](https://pyinstaller.narkive.com/JO1pAoXj/mac-osx-s-dirhelper-deletes-files-from-frozen-bins-while-the-app-is-running) (PyInstaller mailing list, 2015-06-24): Discusses why one-file Python apps fail after days idle, with options for developers.
4. [Files under $TMPDIR/opencode are being deleted (9 repos lost HEAD, config and loose refs)](https://github.com/developing-today/code/issues/1862) (GitHub, 2026-10): Reports Git repositories in $TMPDIR damaged by the cleanup. The log showed no dirhelper entries, but a later comment calls the cause confirmed.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss dirhelper

Seen it use too much CPU, or know what is missing here? [Open an issue about dirhelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dirhelper%3A%20&process=dirhelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dirhelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dirhelper.md)
