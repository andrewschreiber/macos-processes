---
name: "RFBEventHelperd"
summary: "A helper daemon for Apple's Screen Sharing app, which shows and controls another Mac's screen."
summary_basis: documented
path: "/System/Library/CoreServices/RFBEventHelper.bundle/Contents/MacOS/RFBEventHelperd"
kind: daemon
launchd_labels: ["com.apple.RFBEventHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# RFBEventHelperd

A helper daemon for Apple's Screen Sharing app, which shows and controls another Mac's screen.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Screen Sharing app |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about RFBEventHelperd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RFBEventHelperd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RFBEventHelperd%3A%20&process=RFBEventHelperd) |

## What it does

Apple's man page says only that the Screen Sharing app uses it and that it should not be run directly. launchd runs it as root. A TigerVNC developer found in 2021 that it imports the macOS event tap functions, which can intercept keyboard and mouse events. The same developer cites claims that Screen Sharing needs it to forward all key presses, but Apple does not document this.

**History.** Its man page is dated April 8, 2017, and a copy from macOS Mojave (10.14) is online.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.RFBEventHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RFBEventHelper.bundle/Contents/MacOS/RFBEventHelperd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Screen Sharing app may stop forwarding some key presses to the other Mac. This rests on secondhand claims cited by a TigerVNC developer. ([reported](https://bugzilla.cendio.com/show_bug.cgi?id=4660))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.RFBEventHelper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.RFBEventHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.RFBEventHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Bug 4660](https://bugzilla.cendio.com/show_bug.cgi?id=4660) (Cendio Bugzilla (TigerVNC), 2021-12-22): A developer lists the imported event functions and asks how the helper gets its privileges.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss RFBEventHelperd

Seen it use too much CPU, or know what is missing here? [Open an issue about RFBEventHelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RFBEventHelperd%3A%20&process=RFBEventHelperd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RFBEventHelperd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/rfbeventhelperd.md)
