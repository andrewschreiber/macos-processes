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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/scsid)

## Normal or not?

Apple's man page says it starts at boot and relaunches as needed when SCSI subsystem preferences change. The documented path is /usr/libexec/scsid.

## Is scsid a virus?

The genuine scsid is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.scsid"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/scsid`.

## Can I disable scsid?

- Changes to SCSI subsystem preferences would probably not be handled, but no source describes the exact effect. (inferred)

## What does scsid do?

launchd starts it as root at load, and it offers the Mach service com.apple.iokit.scsid. Apple's man page says users should not invoke it, that starting it by hand after boot does nothing, and points to fibreconfig(8), which configures Fibre Channel controllers and targets.

**Starts.** At startup.

**Connected with.** SCSI subsystem preferences.

**History.** The man page is still dated January 4, 2005 in macOS 27.3.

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
- **Mach services:** `com.apple.iokit.scsid`.

## launchd jobs

- `com.apple.scsid` (daemon): `/System/Library/LaunchDaemons/com.apple.scsid.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about scsid](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=scsid%3A%20&process=scsid) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22scsid%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
