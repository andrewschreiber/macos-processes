---
name: "ScreenSharingLiveActivityExtension"
summary: "Probably draws the Live Activity for Screen Sharing sessions, a small status item in the menu bar or Dynamic Island."
summary_basis: inferred
path: "/System/Library/CoreServices/RemoteManagement/ScreenSharingLiveActivityAgent.app/Contents/PlugIns/ScreenSharingLiveActivityExtension.appex/Contents/MacOS/ScreenSharingLiveActivityExtension"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenSharingLiveActivityExtension

Probably draws the Live Activity for Screen Sharing sessions, a small status item in the menu bar or Dynamic Island.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Screen Sharing, Live Activities in the menu bar |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about ScreenSharingLiveActivityExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenSharingLiveActivityExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenSharingLiveActivityExtension%3A%20&process=ScreenSharingLiveActivityExtension) |

## What it does

This sandboxed extension inside ScreenSharingLiveActivityAgent.app, in the system's RemoteManagement folder, links ActivityKit, WidgetKit and SwiftUI, which points to display and not the connection itself. It also links Contacts and ContactsUI and has an address book entitlement, so it probably shows the other person's contact name or picture; no public Apple description was found.

**History.** Apple says Live Activities from Mac apps need macOS 27.3 or later, or a Mac laptop with Dynamic Island. No source says when this extension first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.screensharing.ScreenSharingLiveActivityAgent.ScreenSharingLiveActivityExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/ScreenSharingLiveActivityAgent.app/Contents/PlugIns/ScreenSharingLiveActivityExtension.appex/Contents/MacOS/ScreenSharingLiveActivityExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Live Activity would probably not appear or update; the effect on the session itself is not known. (inferred)

## What you can do

- To hide a Screen Sharing Live Activity, Control-click it in the menu bar, then click Hide. Apple documents this for Live Activities in general on macOS 27.3 or later. **Risk:** You lose a visible sign of the session; do not assume hiding it ends screen sharing. ([inferred](https://support.apple.com/en-us/120684))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 7, among them private user data (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contactsui`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Other:** `com.apple.private.screensharing.xpcaccepted`, `com.apple.private.suggestions.contacts`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss ScreenSharingLiveActivityExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreenSharingLiveActivityExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenSharingLiveActivityExtension%3A%20&process=ScreenSharingLiveActivityExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenSharingLiveActivityExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screensharingliveactivityextension.md)
