---
name: "tmp_cleaner"
summary: "Checks /tmp daily and removes old content that has not been modified recently."
summary_basis: documented
path: "/usr/libexec/tmp_cleaner"
kind: daemon
launchd_labels: ["com.apple.tmp_cleaner"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tmp\_cleaner

Checks /tmp daily and removes old content that has not been modified recently.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | The /tmp folder, Developer tools and background servers that keep lock, PID or config files in /tmp |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about tmp\_cleaner](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tmp_cleaner%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tmp_cleaner%3A%20&process=tmp_cleaner) |

## What it does

This root daemon is started by the launchd job com.apple.tmp\_cleaner; Apple's man page says it takes no arguments and users should not launch it manually. Developers who examined it report that it deletes regular files whose access, modification and change times are all more than three days old, leaves sockets, and removes directories empty for three days.

**History.** The man page says it first appeared in macOS 14.0. In 2017 an Apple engineer described /tmp cleanup as part of the older periodic scripts, a tool Heise reports Apple removed in macOS 15.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tmp_cleaner`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Old files in /tmp would probably pile up. (inferred)

## Why it gets busy

- The daily check of /tmp. (documented)
- The daily run reportedly starts at midnight, or at the next wake if the Mac was asleep then. ([reported](https://github.com/DeusData/codebase-memory-mcp/pull/2289))
- A very large number of files in /tmp probably prolongs the check. (inferred)

**Normal or not?** A short run once a day fits its documented job.

## What you can do

- If files you need vanish from /tmp, store them in a permanent folder. One project moved its regular files to its state folder and left only sockets in /tmp. **Risk:** Programs that expect the old path must be reconfigured. ([reported](https://github.com/muruhq/muru/issues/948))
- If your long-running program must keep files in /tmp, refresh their timestamps regularly; one project does this every 60 seconds through the open file descriptor. **Risk:** Files can be deleted if refreshing stops; locking a file does not protect it. ([reported](https://github.com/DeusData/codebase-memory-mcp/pull/2289))

## What it can reach

- **Entitlements:** none.

## Files

- `/tmp`: The folder it cleans, shared by many programs; it holds no data belonging to tmp\_cleaner itself.

## launchd jobs

- `com.apple.tmp_cleaner` (daemon): `/System/Library/LaunchDaemons/com.apple.tmp_cleaner.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS: background process manager becomes unreachable after 3 days, because tmp\_cleaner deletes its pid and config files in /tmp](https://github.com/cachix/devenv/issues/3316) (GitHub, 2026-10-24): Shows the cleanup rule on macOS 27.0.1 and how a background tool fails when its files are deleted.
2. [Only sockets under /tmp: macOS's nightly cleaner deletes an instance's registry entry and run files after three days](https://github.com/muruhq/muru/issues/948) (GitHub, 2026-11-26): Traces lost files to a midnight run and explains keeping only sockets in /tmp.
3. [fix(daemon): keep held runtime files fresh and exit when one is lost](https://github.com/DeusData/codebase-memory-mcp/pull/2289) (GitHub, 2026-09-21): Explains why locked files still get deleted, with a merged fix and timing evidence.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss tmp\_cleaner

Seen it use too much CPU, or know what is missing here? [Open an issue about tmp\_cleaner](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tmp_cleaner%3A%20&process=tmp_cleaner) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tmp_cleaner%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tmp_cleaner.md)
