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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/rfbeventhelperd)

## Is RFBEventHelperd a virus?

The genuine RFBEventHelperd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.RFBEventHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RFBEventHelper.bundle/Contents/MacOS/RFBEventHelperd`.

## Can I disable RFBEventHelperd?

- The Screen Sharing app may stop forwarding some key presses to the other Mac. This rests on secondhand claims cited by a TigerVNC developer. ([bugzilla.cendio.com](https://bugzilla.cendio.com/show_bug.cgi?id=4660), reported)

## What does RFBEventHelperd do?

Apple's man page says only that the Screen Sharing app uses it and that it should not be run directly. launchd runs it as root. A TigerVNC developer found in 2021 that it imports the macOS event tap functions, which can intercept keyboard and mouse events. The same developer cites claims that Screen Sharing needs it to forward all key presses, but Apple does not document this.

**Starts.** On demand.

**Connected with.** Screen Sharing app.

**History.** Its man page is dated April 8, 2017, and a copy from macOS Mojave (10.14) is online.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.RFBEventHelper`.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.RFBEventHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.RFBEventHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Bug 4660](https://bugzilla.cendio.com/show_bug.cgi?id=4660) (Cendio Bugzilla (TigerVNC), 2021-12-22): A developer lists the imported event functions and asks how the helper gets its privileges.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about RFBEventHelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RFBEventHelperd%3A%20&process=RFBEventHelperd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RFBEventHelperd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
