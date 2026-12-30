---
name: "colorsync.useragent"
summary: "Per-user background agent for ColorSync, the macOS color management system, reported to give apps the installed color profile list."
summary_basis: documented
path: "/System/Library/Frameworks/ColorSync.framework/Support/colorsync.useragent"
kind: agent
launchd_labels: ["com.apple.colorsync.useragent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# colorsync.useragent

Per-user background agent for ColorSync, the macOS color management system, reported to give apps the installed color profile list.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Display color profiles, ColorSync Utility, Virtual display apps such as BetterDisplay |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about colorsync.useragent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22colorsync.useragent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=colorsync.useragent%3A%20&process=colorsync.useragent) |

## What it does

Apple's man page says only that it provides services for the ColorSync framework, has no options and should not be run manually. launchd runs it with the Mach service com.apple.colorsync.useragent, and user reports often name it together with colorsyncd and colorsync.displayservices.

**History.** The man page is dated November 17, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.colorsync"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ColorSync.framework/Support/colorsync.useragent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that ask for the profile list can freeze when the agent does not answer. A spindump showed BetterDisplay, Activity Monitor and CleanShot X waiting on it. ([reported](https://github.com/waydabber/BetterDisplay/issues/6044))
- With this agent and colorsyncd both disabled, one user saw BetterDisplay use a system default profile but reported no other problems. ([reported](https://github.com/waydabber/BetterDisplay/discussions/5357))

## Why it gets busy

- Turning on a second virtual display in BetterDisplay: one user on macOS 26.3.1 saw very high CPU use here and in colorsyncd, which the developer could not reproduce. ([reported](https://github.com/waydabber/BetterDisplay/discussions/5357))
- Software that creates virtual displays with a new identity on every launch: macOS saves a new profile each time, and the ColorSync processes reread them all. ([reported](https://dev.to/vishwas3000/the-mac-got-slower-and-quitting-the-app-didnt-fix-it-1jod))
- An HDMI monitor that is switched off but still plugged in. One project found that ColorSync then rewrote display profiles in a loop, in a folder this agent watches. ([reported](https://github.com/clintcan/macrdp/pull/362))

## What you can do

- If you develop virtual display software, build each serial number from the display's size and slot, not the process ID, so macOS does not see a new monitor on every launch. **Risk:** Existing profiles stay on disk; the author says they are owned by root and must be deleted by hand. ([reported](https://dev.to/vishwas3000/the-mac-got-slower-and-quitting-the-app-didnt-fix-it-1jod))
- For a profile rewrite loop, one project deleted the display registry, /Library/Caches/ColorSync/com.apple.colorsync.devices, after a reboot and deleting profiles had not helped. **Risk:** One project's finding, not Apple advice. Side effects are not discussed, so back up the file first. ([reported](https://github.com/clintcan/macrdp/pull/362))
- One user stopped a hang with virtual displays by disabling both colorsyncd and this agent with launchctl disable, calling it a temporary fix. **Risk:** Not supported by Apple. The user suspected that apps that rely on ColorSync might have issues. ([reported](https://github.com/waydabber/BetterDisplay/discussions/5357))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.colorsync.useragent`.

## Files

- `~/Library/ColorSync/Profiles`: Profiles installed for the current user. ([source](https://developer.apple.com/documentation/colorsync/color-profiles.md))
- `/Library/ColorSync/Profiles`: Profiles installed for everyone on the Mac. ([source](https://developer.apple.com/documentation/colorsync/color-profiles.md))
- `/Library/ColorSync/Profiles/Displays`: Display profiles. One user saw files here rewritten every minute during the problem. ([source](https://github.com/waydabber/BetterDisplay/discussions/5357))
- `/Library/Caches/ColorSync/com.apple.colorsync.devices`: Registry of displays known to ColorSync, according to one project; not specific to this agent. ([source](https://github.com/clintcan/macrdp/pull/362))

## launchd jobs

- `com.apple.colorsync.useragent` (agent): `/System/Library/LaunchAgents/com.apple.colorsync.useragent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ColorSync hang in MacOS Tahoe 26.3.1 - solved by disabling colorsyncd and colorsync.useragent](https://github.com/waydabber/BetterDisplay/discussions/5357) (GitHub, 2026-04-27): Setup details, reproduction steps, developer replies and other user reports.
2. [docs: a switched-off monitor can trap ColorSync in a loop that slows sessions](https://github.com/clintcan/macrdp/pull/362) (GitHub, 2026-12-08): How the ColorSync processes can keep triggering each other, and how to spot it.
3. [App menu can freeze while waiting for ColorSync profile updates](https://github.com/waydabber/BetterDisplay/issues/6044) (GitHub, 2026-11-11): Spindump analysis of apps blocked while they wait for this agent on macOS 26.7.1.
4. [The Mac got slower, and quitting the app didn't fix it](https://dev.to/vishwas3000/the-mac-got-slower-and-quitting-the-app-didnt-fix-it-1jod) (DEV Community, 2026-09-01): A developer traces ColorSync CPU load to changing virtual display identities, with measurements and a code fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss colorsync.useragent

Seen it use too much CPU, or know what is missing here? [Open an issue about colorsync.useragent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=colorsync.useragent%3A%20&process=colorsync.useragent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22colorsync.useragent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/colorsync.useragent.md)
