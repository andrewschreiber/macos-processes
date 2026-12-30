---
name: "pboard"
summary: "Runs the pasteboard server, the shared macOS clipboard that holds what you cut or copy and passes it on when you paste."
summary_basis: documented
path: "/usr/libexec/pboard"
kind: agent
launchd_labels: ["com.apple.pboard"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pboard

Runs the pasteboard server, the shared macOS clipboard that holds what you cut or copy and passes it on when you paste.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Copy and paste, Drag and drop, Services menu, Universal Clipboard |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about pboard](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pboard%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pboard%3A%20&process=pboard) |

## What it does

Apps exchange XPC messages with it, and can promise data in a format and supply it only when another app asks. launchd runs it as an agent for the logged-in user, and its man page says users should not run it manually.

**History.** The man page is dated July 1, 2005. Apple says the general pasteboard takes part in Universal Clipboard since macOS 10.12.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.pboard"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/pboard`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Cut, copy and paste, within and between apps, which can reach the server only through NSPasteboard. ([documented](https://developer.apple.com/documentation/appkit/nspasteboard.md))
- Drag and drop and data exchange with Services menu items. ([documented](https://developer.apple.com/documentation/appkit/nspasteboard.md))
- Probably Universal Clipboard on this Mac, which uses the general pasteboard. ([inferred](https://developer.apple.com/documentation/appkit/nspasteboard.md))

**Supported way to turn it off.** None for copy and paste itself. To stop Universal Clipboard, and Handoff with it, turn off "Allow Handoff between this Mac and your iCloud devices" in System Settings \> General \> AirDrop & Handoff (AirDrop & Continuity in newer versions).

## Why it gets busy

- Copying on a nearby iOS device: two users of the macOS Sierra betas in 2016 then saw pboard take all CPU, cause unknown. ([reported](https://developer.apple.com/forums/thread/51870))
- Probably copying very large items, because the server keeps copied data in its own memory. ([inferred](https://developer.apple.com/library/ios/DOCUMENTATION/Cocoa/Conceptual/PasteboardGuide106/Articles/pbConcepts.html))

## What you can do

- First try Copy and Paste from the Edit menu. If only the keys fail, look for a shortcut conflict or a keyboard problem, not a pboard problem. **Risk:** None known. ([reported](https://osxdaily.com/?p=71249))
- If copy and paste is stuck, quit the affected apps, run killall pboard in Terminal or force quit pboard in Activity Monitor, then reopen the app and test. **Risk:** The page does not mention it, but you will probably lose what is on the clipboard. Results are mixed: some readers say it worked, others say it did not or that the problem came back. ([reported](https://osxdaily.com/?p=71249))
- If the trouble starts when you copy on another Apple device, turn off Handoff on the Mac as a test. **Risk:** Handoff and Universal Clipboard stop working on this Mac until you turn it back on. ([inferred](https://support.apple.com/102430))

## What it can reach

- **Entitlements:** 7, among them security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreservices.uauseractivitypasteboardclient.xpc`, `com.apple.pasteboard.1`.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.endpoint-security.submit.pboard`

**Other:** `com.apple.private.biome.read-write`, `com.apple.private.coreservices.useractivityd.sharedpasteboard`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.security.exception.process-info`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.pboard` (agent): `/System/Library/LaunchAgents/com.apple.pboard.plist`

## Security history

- [CVE-2026-84569](https://support.apple.com/149035), fixed in macOS Golden Gate 27: An app may be able to access sensitive user data. Apple added sandbox restrictions on the system pasteboards. The entry does not name pboard, which is the process that manages those pasteboards. Apple names the component Foundation, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Cut-Copy-Paste: Inside the Pasteboard/Clipboard](https://eclecticlight.co/2020/05/12/cut-copy-paste-inside-the-pasteboard-clipboard/) (The Eclectic Light Company, 2020-05-12): Follows a copy and a paste through the log and lists the requests pboard supports.
2. [Copy Paste Not Working on Mac? Here’s How to Fix a Stuck Clipboard](https://osxdaily.com/?p=71249) (OSXDaily, 2018-02-02): Steps for restarting pboard, with years of reader comments on whether it helped.
3. [pboard taking all CPU on Beta 2](https://developer.apple.com/forums/thread/51870) (Apple Developer Forums, 2016-07): Two users link the CPU spike to copying on an iOS 10 device. No reply from Apple.
4. [Pasteboard Concepts](https://developer.apple.com/library/ios/DOCUMENTATION/Cocoa/Conceptual/PasteboardGuide106/Articles/pbConcepts.html) (Apple Developer Documentation Archive): Apple's old guide to named pasteboards, promised data and memory, which calls the server process pbs.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss pboard

Seen it use too much CPU, or know what is missing here? [Open an issue about pboard](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pboard%3A%20&process=pboard) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pboard%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pboard.md)
