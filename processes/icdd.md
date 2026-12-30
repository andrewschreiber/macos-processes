---
name: "icdd"
summary: "Image Capture's discovery daemon, which matches connected cameras, scanners and other image devices with the right driver modules."
summary_basis: documented
path: "/System/Library/Image Capture/Support/icdd"
kind: agent
launchd_labels: ["com.apple.icdd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# icdd

Image Capture's discovery daemon, which matches connected cameras, scanners and other image devices with the right driver modules.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Image Capture, Photos import from a camera, Scanners (USB and network), Third-party camera and scanner software |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about icdd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22icdd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=icdd%3A%20&process=icdd) |

## What it does

It has no configuration options, and Apple says users should not run it manually. The man page calls it a system daemon, but on macOS 27.3 launchd runs it as an agent for the logged-in user, starting at load and kept alive even with no device attached.

**History.** Since macOS Sierra 10.12, Image Capture device modules launch only when a user starts to use the hardware, not on connection. Apple's note does not name icdd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.icdd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Image Capture/Support/icdd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Image Capture, Photos and third-party apps would probably not find cameras and scanners that need Image Capture drivers. (inferred)

## Why it gets busy

- A very large device cache. One user found an 80 MB file along with high CPU use and an undetected camera. ([reported](https://web.archive.org/web/20261116195006/https://discussions.apple.com/thread/252765896), not rechecked)
- Many scanners come and go on a busy network, each adding cache entries. ([reported](https://qastack.fr/apple/258323/icdd-process-consuming-substantial-memory-on-macos))
- Constant disk writes after the macOS 13.3 update, reported by a user with a 28 MB cache. ([reported](https://web.archive.org/web/20261118121316/https://discussions.apple.com/thread/254751180), not rechecked)
- Sustained use of a full CPU core after the macOS 11.3.1 update. ([reported](https://web.archive.org/web/20261116194858/https://discussions.apple.com/thread/252749408), not rechecked)

**Normal or not?** Check the cache file size in ~/Library/Application Support/icdd. Users with problems reported 28 MB and 80 MB; a rebuilt file was only a few kilobytes.

## What you can do

- Move deviceInfoCache.plist or deviceInfoCacheV2.plist out of ~/Library/Application Support/icdd to another folder, then log out and back in. icdd builds a new file. **Risk:** User workaround, not Apple guidance. Remembered device details are lost until rebuilt. One user saw the file slowly grow again. ([reported](https://web.archive.org/web/20261116195006/https://discussions.apple.com/thread/252765896), not rechecked)
- If the old cache returns at once, log out and remove the file from another admin account. A user reported that icdd rewrites it during the session. **Risk:** Changes another user's Library. Remove only the icdd cache file. ([reported](https://web.archive.org/web/20261117111106/https://discussions.apple.com/thread/255397823), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera.
- **Entitlements:** 10, among them private user data (3), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.icdd`.
- **Network:** It appears to look for local network scanners with Bonjour; a developer's icdd log shows it creating Bonjour devices. No source found describes connections to internet servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.override-prompt-policy`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Other:** `com.apple.frontboard.launchapplications`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Application Support/icdd/deviceInfoCache.plist`: Device cache named in reports from macOS 11 and 13. ([source](https://web.archive.org/web/20261116195006/https://discussions.apple.com/thread/252765896))
- `~/Library/Application Support/icdd/deviceInfoCacheV2.plist`: Another cache version. A user reported that it holds printer and scanner names. ([source](https://web.archive.org/web/20261117111106/https://discussions.apple.com/thread/255397823))

## launchd jobs

- `com.apple.icdd` (agent): `/System/Library/LaunchAgents/com.apple.icdd.plist`

## Security history

- [CVE-2024-54463](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to access removable volumes without user consent. Apple's entry does not name icdd. Apple names the component Image Capture, not this process.
- [CVE-2024-40831](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to access a user's Photos Library. Apple's entry does not name icdd. Apple names the component Image Capture, not this process.
- [CVE-2024-23253](https://support.apple.com/en-us/120895), fixed in macOS Sonoma 14.4: An app may be able to access a user's Photos Library. Apple's entry does not name icdd. Apple names the component Image Capture, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Plan 2 task 2: ICA session/open callbacks (clear -21345)](https://github.com/tthoma24/brscan-mac/pull/62) (GitHub, 2026-09-05): For driver developers: why a scanner driver failed with connection error -21345, and the code fix.
2. [icdd and mds\_store constantly writing on disc after update to ventura 13.3](https://web.archive.org/web/20261118121316/https://discussions.apple.com/thread/254751180) (Apple Community, 2023, archived copy): Covers constant disk writes and warns that the deleted cache slowly grows again.
3. [Mac OS Big Sur Does Not See Canon Camera, Epson Scanner](https://web.archive.org/web/20261116195006/https://discussions.apple.com/thread/252765896) (Apple Community, archived copy): Links high CPU use and an undetected camera to an oversized cache, with before and after sizes.
4. [icdd permanently uses 100% CPU after update to 11.3.1](https://web.archive.org/web/20261116194858/https://discussions.apple.com/thread/252749408) (Apple Community, archived copy): Reports sustained CPU use on a 2018 MacBook Pro after a macOS update.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss icdd

Seen it use too much CPU, or know what is missing here? [Open an issue about icdd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=icdd%3A%20&process=icdd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22icdd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/icdd.md)
