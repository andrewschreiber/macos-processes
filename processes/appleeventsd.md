---
name: "appleeventsd"
summary: "Coordinates most Apple Events, the messages that apps and scripts use to control or query other apps."
summary_basis: documented
path: "/System/Library/CoreServices/appleeventsd"
kind: daemon
launchd_labels: ["com.apple.coreservices.appleevents"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appleeventsd

Coordinates most Apple Events, the messages that apps and scripts use to control or query other apps.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_appleevents |
| Starts | On demand |
| Connected with | AppleScript and other app automation, Show in Finder and Reveal in Finder, Archive Utility, Automation in Privacy & Security settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about appleeventsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleeventsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleeventsd%3A%20&process=appleeventsd) |

## What it does

launchd loads it as one system-wide daemon under its own account, \_appleevents, and apps reach it through the Mach service com.apple.coreservices.appleevents. After a restart it normally notifies all processes so they can reconnect, and it probably takes part in the Automation permission check, since it links Apple's TCC privacy framework and holds a TCC entitlement.

**History.** First appeared in Mac OS X 10.8, according to its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleeventsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/appleeventsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 to 1.9 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Most Apple Events between apps, including AppleScript commands, would probably fail or wait. (inferred)
- Show in Finder and similar commands stopped working when the daemon was in a bad state on OS X 10.8.2. ([reported](https://dae.me/blog/1511/show-in-finder-not-working-in-mountain-lion/))
- Archive Utility could stall until the daemon was restarted, per a 2013 article and its readers. ([reported](https://osxdaily.com/2013/02/06/fix-archive-utility-not-working-mac-os-x/))

**Supported way to turn it off.** System Settings \> Privacy & Security \> Automation allows or blocks control of other apps for each listed app. It does not turn the daemon off.

## What you can do

- If Show in Finder stops working in several apps, log out and back in. A 2012 report on OS X 10.8.2 says this helped when relaunching Finder did not. **Risk:** Closes all open apps, so save first. The report is old, and its author later said a system update fixed the bug. ([reported](https://dae.me/blog/1511/show-in-finder-not-working-in-mountain-lion/))
- If Archive Utility stalls, quit appleeventsd in Activity Monitor or run: sudo killall appleeventsd. It then reloads. Readers reported success up to macOS Mojave. **Risk:** Interrupts messages between all apps, so save first. One reader reported a Finder crash, another a frozen system that needed a forced restart. ([reported](https://osxdaily.com/2013/02/06/fix-archive-utility-not-working-mac-os-x/))

## What it can reach

- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreservices.appleevents`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.compute-designated-requirement`

**Other:** `com.apple.private.appleevents.daemon`, `com.apple.runningboard.assertions.appleevents`, `com.apple.runningboard.assertions.launchservices`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.coreservices.appleevents.plist`: The launchd job that loads the daemon, listed in its man page. It is not user data. ([source](https://manp.gs/mac/8/appleeventsd))

## Management profile keys

- `AppleEvents (Privacy Preferences Policy Control, com.apple.TCC.configuration-profile-policy)`: Allows specified apps to send a restricted Apple Event to another process. It does not control whether the daemon runs. ([source](https://support.apple.com/guide/deployment/dep38df53c2a/web))

## launchd jobs

- `com.apple.coreservices.appleevents` (daemon): `/System/Library/LaunchDaemons/com.apple.coreservices.appleevents.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [“Show in Finder” not working in Mountain Lion](https://dae.me/blog/1511/show-in-finder-not-working-in-mountain-lion/) (dae.me, 2012-10-31): Symptoms of a stuck daemon on 10.8.2, with comments through 2015.
2. [Fix Archive Utility When It Stops Working, Crashes, or Freezes in Mac OS X](https://osxdaily.com/2013/02/06/fix-archive-utility-not-working-mac-os-x/) (osxdaily.com, 2013-02-06): Reader comments show where restarting the daemon helped, up to Mojave, and where it caused trouble.
3. [APPLEEVENTSD()](https://manp.gs/mac/8/appleeventsd) (manp.gs): Web copy of Apple's man page, with the daemon's two command options.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss appleeventsd

Seen it use too much CPU, or know what is missing here? [Open an issue about appleeventsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleeventsd%3A%20&process=appleeventsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleeventsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleeventsd.md)
