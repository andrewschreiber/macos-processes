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

macOS 13 to 27 · Macs and VMs · daemon, runs as \_appleevents

[Web page with charts](https://usesour.com/docs/macos/appleeventsd)

## What you can do

- If Show in Finder stops working in several apps, log out and back in. A 2012 report on OS X 10.8.2 says this helped when relaunching Finder did not. **Risk:** Closes all open apps, so save first. The report is old, and its author later said a system update fixed the bug. ([dae.me](https://dae.me/blog/1511/show-in-finder-not-working-in-mountain-lion/), reported)
- If Archive Utility stalls, quit appleeventsd in Activity Monitor or run: sudo killall appleeventsd. It then reloads. Readers reported success up to macOS Mojave. **Risk:** Interrupts messages between all apps, so save first. One reader reported a Finder crash, another a frozen system that needed a forced restart. ([osxdaily.com](https://osxdaily.com/2013/02/06/fix-archive-utility-not-working-mac-os-x/), reported)

## Is appleeventsd a virus?

The genuine appleeventsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleeventsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/appleeventsd`.

## Can I disable appleeventsd?

- Most Apple Events between apps, including AppleScript commands, would probably fail or wait. (inferred)
- Show in Finder and similar commands stopped working when the daemon was in a bad state on OS X 10.8.2. ([dae.me](https://dae.me/blog/1511/show-in-finder-not-working-in-mountain-lion/), reported)
- Archive Utility could stall until the daemon was restarted, per a 2013 article and its readers. ([osxdaily.com](https://osxdaily.com/2013/02/06/fix-archive-utility-not-working-mac-os-x/), reported)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Automation allows or blocks control of other apps for each listed app. It does not turn the daemon off.

## What does appleeventsd do?

launchd loads it as one system-wide daemon under its own account, \_appleevents, and apps reach it through the Mach service com.apple.coreservices.appleevents. After a restart it normally notifies all processes so they can reconnect, and it probably takes part in the Automation permission check, since it links Apple's TCC privacy framework and holds a TCC entitlement.

**Starts.** On demand.

**Connected with.** AppleScript and other app automation, Show in Finder and Reveal in Finder, Archive Utility, Automation in Privacy & Security settings.

**History.** First appeared in Mac OS X 10.8, according to its man page.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 to 1.9 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreservices.appleevents`.

<details><summary>All 4 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.compute-designated-requirement`

**Other**

- `com.apple.private.appleevents.daemon`
- `com.apple.runningboard.assertions.appleevents`
- `com.apple.runningboard.assertions.launchservices`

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

1. [“Show in Finder” not working in Mountain Lion](https://dae.me/blog/1511/show-in-finder-not-working-in-mountain-lion/) (dae.me, 2012-10-31): Symptoms of a stuck daemon on 10.8.2, with comments through 2015.
2. [Fix Archive Utility When It Stops Working, Crashes, or Freezes in Mac OS X](https://osxdaily.com/2013/02/06/fix-archive-utility-not-working-mac-os-x/) (osxdaily.com, 2013-02-06): Reader comments show where restarting the daemon helped, up to Mojave, and where it caused trouble.
3. [APPLEEVENTSD()](https://manp.gs/mac/8/appleeventsd) (manp.gs): Web copy of Apple's man page, with the daemon's two command options.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about appleeventsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleeventsd%3A%20&process=appleeventsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleeventsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
