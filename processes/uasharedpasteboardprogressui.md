---
name: "UASharedPasteboardProgressUI"
summary: "Shows progress while Universal Clipboard transfers copied content between your Apple devices."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/UserActivity.framework/Agents/UASharedPasteboardProgressUI.app/Contents/MacOS/UASharedPasteboardProgressUI"
kind: agent
launchd_labels: ["com.apple.coreservices.UASharedPasteboardProgressUI"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UASharedPasteboardProgressUI

Shows progress while Universal Clipboard transfers copied content between your Apple devices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Universal Clipboard, Handoff, Copy and paste between Apple devices |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about UASharedPasteboardProgressUI](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UASharedPasteboardProgressUI%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UASharedPasteboardProgressUI%3A%20&process=UASharedPasteboardProgressUI) |

## What it does

A launchd agent for the logged-in user, it offers one Mach service and is called by useractivityd. Universal Clipboard itself relies on Handoff to move the content.

**History.** The man page is dated October 25, 2016, even in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreservices.UASharedPasteboardProgressUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UserActivity.framework/Agents/UASharedPasteboardProgressUI.app/Contents/MacOS/UASharedPasteboardProgressUI`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Universal Clipboard progress would probably not appear; whether the paste would still finish is not known. (inferred)

**Supported way to turn it off.** System Settings \> General \> AirDrop & Continuity \> Allow Handoff between this Mac and your iCloud devices. Turning it off stops Handoff and copy and paste between devices.

## Why it gets busy

- useractivityd requests the display during a Universal Clipboard transfer. ([documented](https://manp.gs/mac/8/UASharedPasteboardProgressUI))

## What you can do

- If content copied on an iPhone with iOS 27 stops reaching the Mac, restart the iPhone. Users in an Apple developer forum thread say this restores Universal Clipboard. **Risk:** iPhone unavailable during restart; the problem can come back. ([reported](https://developer.apple.com/forums/thread/845422))
- Check that the devices are near each other, use the same Apple Account, and each have Bluetooth, Wi-Fi and Handoff on. **Risk:** Also enables other Handoff features. ([documented](https://support.apple.com/en-us/102430))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.coreservices.uasharedpasteboardprogressui.xpc`.

## Management profile keys

- `allowActivityContinuation`: In com.apple.applicationaccess, false disables activity continuation (macOS 10.15 and later). ([source](https://developer.apple.com/documentation/devicemanagement/restrictions))

## launchd jobs

- `com.apple.coreservices.UASharedPasteboardProgressUI` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.coreservices.UASharedPasteboardProgressUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss UASharedPasteboardProgressUI

Seen it use too much CPU, or know what is missing here? [Open an issue about UASharedPasteboardProgressUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UASharedPasteboardProgressUI%3A%20&process=UASharedPasteboardProgressUI) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UASharedPasteboardProgressUI%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uasharedpasteboardprogressui.md)
