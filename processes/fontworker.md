---
name: "fontworker"
summary: "Registers and validates fonts so that macOS and apps can use them."
summary_basis: documented
path: "/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/fontworker"
kind: agent
launchd_labels: ["com.apple.FontWorker"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fontworker

Registers and validates fonts so that macOS and apps can use them.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Fonts, Font Book |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about fontworker](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fontworker%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fontworker%3A%20&process=fontworker) |

## What it does

launchd runs it as an agent for the logged-in user, with the Mach services com.apple.FontWorker and com.apple.FontWorker.ATS. Its man page names fontd as related, lists no configuration options, and says users should not run it manually.

**History.** First appeared in Mac OS X 10.6, according to its man page, dated December 6, 2008.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fontworker"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/fontworker`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.5 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Font registration and validation would probably fail or stall, so new fonts might not become available. (inferred)

## Why it gets busy

- Probably when fonts are installed or validated; Font Book checks each font as you install it. ([inferred](https://support.apple.com/en-gw/guide/font-book/fntbk1000/mac))

## What you can do

- In Font Book, select all fonts, choose the validate command in the File menu, and look for warnings or errors. This was suggested for high CPU use, but nobody in the thread confirmed that it helped. **Risk:** Validation only checks fonts, but Remove Checked deletes the selected ones, which can change how documents look. Copy the font files first. ([reported](https://groups.google.com/g/comp.sys.mac.system/c/GbK5eJxkAjM))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.FontWorker`, `com.apple.FontWorker.ATS`.

## launchd jobs

- `com.apple.FontWorker` (agent), session: Aqua, CryptexContainer: `/System/Library/LaunchAgents/com.apple.FontWorker.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What is 'fontworker' doing?](https://groups.google.com/g/comp.sys.mac.system/c/GbK5eJxkAjM) (Google Groups (comp.sys.mac.system), 2014-02-24): An old report of high CPU use that survived a kill and a reboot, with no confirmed cause.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss fontworker

Seen it use too much CPU, or know what is missing here? [Open an issue about fontworker](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fontworker%3A%20&process=fontworker) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fontworker%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fontworker.md)
