---
name: "scsid"
summary: "The daemon that handles the Mac's SCSI subsystem preferences and runs when they change."
summary_basis: documented
path: "/usr/libexec/scsid"
kind: daemon
launchd_labels: ["com.apple.scsid"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# scsid

The daemon that handles the Mac's SCSI subsystem preferences and runs when they change.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | SCSI subsystem preferences |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about scsid](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22scsid%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=scsid%3A%20&process=scsid) |

## What it does

launchd starts it as root at load, and it offers the Mach service com.apple.iokit.scsid. Apple's man page says users should not invoke it, that starting it by hand after boot does nothing, and points to fibreconfig(8), which configures Fibre Channel controllers and targets.

**History.** The man page is still dated January 4, 2005 in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.scsid"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/scsid`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Changes to SCSI subsystem preferences would probably not be handled, but no source describes the exact effect. (inferred)

## Why it gets busy

**Normal or not?** Apple's man page says it starts at boot and relaunches as needed when SCSI subsystem preferences change. The documented path is /usr/libexec/scsid.

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.iokit.scsid`.

## launchd jobs

- `com.apple.scsid` (daemon): `/System/Library/LaunchDaemons/com.apple.scsid.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss scsid

Seen it use too much CPU, or know what is missing here? [Open an issue about scsid](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=scsid%3A%20&process=scsid) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22scsid%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/scsid.md)
