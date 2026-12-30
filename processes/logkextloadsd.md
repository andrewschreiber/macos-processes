---
name: "logkextloadsd"
summary: "Logs information about kernel extensions (kexts) loaded on the Mac."
summary_basis: documented
path: "/usr/libexec/logkextloadsd"
kind: daemon
launchd_labels: ["com.apple.logkextloadsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# logkextloadsd

Logs information about kernel extensions (kexts) loaded on the Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| Connected with | Kernel extensions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about logkextloadsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logkextloadsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logkextloadsd%3A%20&process=logkextloadsd) |

## What it does

launchd runs it as root from the system job com.apple.logkextloadsd, which offers no Mach services; the binary has no entitlements. Its one-line man page says not to run it directly and does not say where the log goes or who reads it.

**History.** The man page is dated November 12, 2012, and is the same in macOS 10.14 Mojave. The process is in a list of OS X 10.10 Yosemite launchd jobs and still present in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.logkextloadsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/logkextloadsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably only its log of loaded kernel extensions; no source describes other effects. (inferred)

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.logkextloadsd` (daemon): `/System/Library/LaunchDaemons/com.apple.logkextloadsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [logkextloadsd(8) mojave man page](https://www.unix.com/man-page/mojave/8/LOGKEXTLOADSD/) (unix.com, 2012-11-12): Apple's man page from macOS Mojave, for comparison with the current one.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss logkextloadsd

Seen it use too much CPU, or know what is missing here? [Open an issue about logkextloadsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logkextloadsd%3A%20&process=logkextloadsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logkextloadsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/logkextloadsd.md)
