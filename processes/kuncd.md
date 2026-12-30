---
name: "kuncd"
summary: "Shows notices and alerts for kernel code, such as kernel extensions, and starts user-space helper tools at the kernel's request."
summary_basis: documented
path: "/usr/libexec/kuncd"
kind: daemon
launchd_labels: ["com.apple.kuncd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kuncd

Shows notices and alerts for kernel code, such as kernel extensions, and starts user-space helper tools at the kernel's request.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Alerts requested by the kernel or kernel extensions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about kuncd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kuncd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kuncd%3A%20&process=kuncd) |

## What it does

The Kernel User Notification Center daemon runs as root and is started on demand by launchd. Apple's man page calls it an unsupported command whose behavior may change without notice.

**History.** The man page says it was introduced in Mac OS X 10.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kuncd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kuncd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Notices and alerts from kernel code would probably not appear. ([inferred](https://github.com/apple/darwin-xnu/blob/main/osfmk/UserNotification/KUNCUserNotifications.c))
- Helper tools that the kernel asks it to run would probably not start. ([inferred](https://github.com/apple/darwin-xnu/blob/main/osfmk/UserNotification/KUNCUserNotifications.c))
- The man page says that after a SIGTERM it unregisters from launchd and does not run again until reregistered. (documented)

## Why it gets busy

- Kernel software asks to show a notice or alert, or to run a helper tool. ([documented](https://www.unix.com/man_page/mojave/8/kuncd/))

**Normal or not?** It normally appears briefly: the man page says it starts on a kernel request and exits 15 seconds after the last one is processed.

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.system.Kernel[UNC]Notifications`.

## launchd jobs

- `com.apple.kuncd` (daemon): `/System/Library/LaunchDaemons/com.apple.kuncd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [KUNCUserNotifications.c in apple/darwin-xnu](https://github.com/apple/darwin-xnu/blob/main/osfmk/UserNotification/KUNCUserNotifications.c) (github.com): Apple's kernel source for the calls that send notices, alerts and execute requests to the daemon.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss kuncd

Seen it use too much CPU, or know what is missing here? [Open an issue about kuncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kuncd%3A%20&process=kuncd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kuncd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kuncd.md)
