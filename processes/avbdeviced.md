---
name: "avbdeviced"
summary: "Manages the persistent AVB (Audio Video Bridging) entities the Mac advertises to exchange audio and video with AVB devices over Ethernet."
summary_basis: documented
path: "/usr/sbin/avbdeviced"
kind: daemon
launchd_labels: ["com.apple.avbdeviced"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# avbdeviced

Manages the persistent AVB (Audio Video Bridging) entities the Mac advertises to exchange audio and video with AVB devices over Ethernet.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | AVB audio devices on Ethernet, Network Device Browser in Audio MIDI Setup, Virtual audio entity (the Mac as an AVB device) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about avbdeviced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22avbdeviced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=avbdeviced%3A%20&process=avbdeviced) |

## What it does

On macOS 27.3 it is a launchd daemon that runs as root and is kept alive, so seeing it does not show that AVB hardware is in use; its man page says not to launch it by hand. Its Mach services cover AVB audio configuration, the audio driver, acquire mode and daemon configuration.

**History.** Introduced with OS X 10.7, according to its 2012 man page, which listed options to turn AVB on or off per interface. The 2014 man page, still shipped in macOS 27.3, lists none.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.avbdeviced"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/avbdeviced`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.avbdeviced`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- The Mac would probably stop advertising its AVB entities, and AVB audio devices could become unavailable. (inferred)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.avb.acquiremode`, `com.apple.avb.audio.configuration`, `com.apple.avb.audio.driver`, `com.apple.avb.audio.driver2`, `com.apple.avb.daemonconfig`.
- **Network:** It advertises AVB entities to devices on the local Ethernet network. No source found describes it contacting internet servers.

## Files

- `/Library/Application Support/Apple/com.apple.avbdeviced.devices`: Configured entities, per the man page.
- `/Library/Application Support/Apple/com.apple.avbdeviced.entityIDs`: Allocated entity IDs, per the man page.

## launchd jobs

- `com.apple.avbdeviced` (daemon): `/System/Library/LaunchDaemons/com.apple.avbdeviced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [man page avbdeviced section 1](https://www.manpagez.com/man/1/avbdeviced/) (manpagez.com, 2012-08-19): OS X 10.8 man page, with options to list AVB-capable interfaces and enable or disable AVB on each.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss avbdeviced

Seen it use too much CPU, or know what is missing here? [Open an issue about avbdeviced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=avbdeviced%3A%20&process=avbdeviced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22avbdeviced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/avbdeviced.md)
