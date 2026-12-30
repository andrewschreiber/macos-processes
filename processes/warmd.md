---
name: "warmd"
summary: "Controls caches that macOS uses during startup and login."
summary_basis: documented
path: "/usr/libexec/warmd"
kind: daemon
launchd_labels: ["com.apple.warmd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# warmd

Controls caches that macOS uses during startup and login.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/warmd)

## Why is warmd using so much CPU?

- Startup and login, when its caches are in use, though the man page does not mention CPU or disk load. ([unix.com](https://www.unix.com/man-page/osx/8/warmd), inferred)
- One iMac user on macOS 10.14.6 saw 100% CPU about 90 seconds after a reboot and login; it left the process list within seconds. No cause was confirmed. ([discussions.apple.com](https://web.archive.org/web/20261116091455/https://discussions.apple.com/thread/251424319), reported, not rechecked)

## Is warmd a virus?

The genuine warmd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.warmd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/warmd`.

## Can I disable warmd?

**`launchctl disable`** (`com.apple.warmd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does warmd do?

launchd starts warmd as root when the system loads its jobs and keeps it alive; the man page says not to invoke it directly. An unattributed text quoted on Jamf Nation in 2018 says it waited up to 10 minutes after launch for requests from a companion agent, warmd\_agent, which may not apply to current macOS.

**Starts.** At startup, restarted under conditions.

**Connected with.** Startup, Login.

**History.** The Mac OS X 10.6 man page, dated September 2009, says warmd "pre-heats commonly used files"; later versions describe cache control at startup and login.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |
| Memory, login screen | 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.warmd.server`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.logging.diagnostic`

</details>

## launchd jobs

- `com.apple.warmd` (daemon): `/System/Library/LaunchDaemons/com.apple.warmd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [man page warmd section 8](http://www.manpagez.com/man/8/warmd/osx-10.6.php) (manpagez.com, 2009-09-17): The Mac OS X 10.6 man page, with an older job description and a reference to warmd\_agent.
2. [warm daemon](https://community.jamf.com/t5/jamf-pro/warm-daemon/td-p/204801) (Jamf Nation, 2018-05-11): Quotes an unattributed text on how warmd waits for warmd\_agent requests after launch.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about warmd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=warmd%3A%20&process=warmd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22warmd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
