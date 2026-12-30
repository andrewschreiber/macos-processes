---
name: "fontd"
summary: "Registers fonts and makes them available to the system and apps."
summary_basis: documented
path: "/System/Library/Frameworks/ApplicationServices.framework/Frameworks/ATS.framework/Support/fontd"
kind: agent
launchd_labels: ["com.apple.xtyped"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fontd

Registers fonts and makes them available to the system and apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Font Book, Fonts in apps, Third-party font managers, Adobe Creative Cloud fonts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about fontd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fontd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fontd%3A%20&process=fontd) |

## What it does

launchd starts it from the job com.apple.xtyped as the logged-in user, and it offers the Mach service com.apple.fonts. It has no configuration options, and Apple says users should not run it by hand.

**History.** Its manual page says fontd first appeared in Mac OS X 10.6, replacing the ATSServer daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fontd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Frameworks/ATS.framework/Support/fontd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.74 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The atsutil manual page warns that shutting down the font server can cause wrongly drawn text and app crashes. A new fontd starts afterward. ([documented](https://www.unix.com/man-page/mojave/8/atsutil))

## Why it gets busy

- One macOS Sequoia user saw fontd reach 100% CPU within seconds of opening an Adobe Creative Cloud app; no cause is confirmed. ([reported](https://community.adobe.com/questions-606/fontd-application-taking-excessive-cpu-usage-on-macos-when-using-any-creative-cloud-app-581045))
- Users report Firefox hangs and fontd CPU spikes when Creative Cloud loads its fonts; a flood of font-change notifications is suspected, not confirmed. ([reported](https://bugzilla.mozilla.org/show_bug.cgi?id=2000406))

## What you can do

- If the load starts with Creative Cloud, uninstall the fonts under Manage fonts, Uploaded fonts in the Creative Cloud app. One user suggests this; nobody in the thread confirmed it. **Risk:** Documents miss those fonts until you add them again. ([reported](https://community.adobe.com/questions-606/fontd-application-taking-excessive-cpu-usage-on-macos-when-using-any-creative-cloud-app-581045))
- To reset your user's fontd databases, run "atsutil databases -removeUser" in Terminal, then log out or restart. They are rebuilt from the standard font folders. **Risk:** You can lose fonts activated outside the standard folders, the list of disabled font faces, and font libraries. ([documented](https://www.unix.com/man-page/mojave/8/atsutil))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.fonts`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.assets.accessible-asset-types`

</details>

## Files

- `~/Library/Preferences/com.apple.FontRegistry.user.plist`: An Apple Community post says Font Book tracks deactivated fonts here; Apple has not confirmed the link to fontd. ([source](https://web.archive.org/web/20261119091658/https://discussions.apple.com/thread/256179167))

## launchd jobs

- `com.apple.xtyped` (agent), session: Aqua, CryptexContainer: `/System/Library/LaunchAgents/com.apple.fontd.useragent.plist`

## Security history

- [CVE-2016-1797](https://support.apple.com/en-gb/103624), fixed in OS X El Capitan 10.11.5: An application may be able to execute arbitrary code with system privileges. Zero Day Initiative places the flaw in the sandbox policy for fontd. Apple names the component ATS, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [(Pwn2Own) Apple OS X fontd Sandbox Escape Vulnerability](https://zerodayinitiative.com/advisories/ZDI-16-360) (Zero Day Initiative, 2016-05-27): Ties CVE-2016-1797 to fontd and gives the disclosure dates.
2. [Creative Cloud font loading causes very long hang](https://bugzilla.mozilla.org/show_bug.cgi?id=2000406) (Mozilla Bugzilla): Hang and CPU reports from macOS 27.2.1, with a possible cause; the bug is open and unconfirmed.
3. [fontd application taking excessive CPU usage on macOS when using any Creative Cloud app](https://community.adobe.com/questions-606/fontd-application-taking-excessive-cpu-usage-on-macos-when-using-any-creative-cloud-app-581045) (Adobe Community, 2025-05-04): Lists what did not help: cache removal, Font Book resets and a macOS Sequoia reinstall.
4. [atsutil(8) mojave man page](https://www.unix.com/man-page/mojave/8/atsutil) (unix.com): Copy of the manual page for the command that checks fontd and removes its databases, with warnings.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss fontd

Seen it use too much CPU, or know what is missing here? [Open an issue about fontd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fontd%3A%20&process=fontd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fontd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fontd.md)
