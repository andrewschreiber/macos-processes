---
name: "QuickLookUIHelper"
summary: "Probably a background helper for Quick Look, which previews files without opening them in an app."
summary_basis: inferred
path: "/System/Library/Frameworks/Quartz.framework/Frameworks/QuickLookUI.framework/Resources/QuickLookUIHelper.app/Contents/MacOS/QuickLookUIHelper"
kind: agent
launchd_labels: ["com.apple.quicklook.ui.helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# QuickLookUIHelper

Probably a background helper for Quick Look, which previews files without opening them in an app.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Quick Look, Finder |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about QuickLookUIHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22QuickLookUIHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=QuickLookUIHelper%3A%20&process=QuickLookUIHelper) |

## What it does

It is an app bundle inside Apple's QuickLookUI framework, and launchd runs it as an agent for the logged-in user. It offers two Mach services, so other processes can contact it. It runs in the App Sandbox and has hardened process entitlements. A 2020 Eclectic Light article on macOS 10.15 says it appears to resolve a document's file type when you double-click the document in the Finder.

**History.** In 2020, Eclectic Light reported that in macOS 10.15 Catalina it appeared to have taken over resolving a document's file type from LaunchServices.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.ui.helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Quartz.framework/Frameworks/QuickLookUI.framework/Resources/QuickLookUIHelper.app/Contents/MacOS/QuickLookUIHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Quick Look previews would probably fail or be incomplete in apps that rely on it. (inferred)

## Why it gets busy

- Double-clicking a document in the Finder started it in the macOS 10.15 log, which explains a launch, not heavy use. ([reported](https://eclecticlight.co/2020/05/04/what-happens-when-you-double-click-a-document-processes-problems-and-solutions/))

**Normal or not?** On macOS 10.15, it usually started in the log right after you double-clicked a document, according to Eclectic Light.

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, reminders.
- **Entitlements:** 24, among them private user data (5), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.quicklook.ui.helper`, `com.apple.quicklook.ui.helper.active`.
- **Network:** Its entitlements allow outgoing connections, but no source found says which servers it contacts or why.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contactsui`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`, `com.apple.security.personal-information.location`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.FaceTime.NoPrompt`, `com.apple.developer.maps`, `com.apple.private.cmphoto.decodeallowlist`, `com.apple.private.dmd.policy`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.security.app-sandbox`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.checked-allocations.soft-mode`, `com.apple.security.hardened-process.dyld-ro`, `com.apple.security.hardened-process.enhanced-security-version`, `com.apple.security.hardened-process.hardened-heap`, `com.apple.security.hardened-process.platform-restrictions`, `com.apple.security.temporary-exception.audio-unit-host`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## launchd jobs

- `com.apple.quicklook.ui.helper` (agent): `/System/Library/LaunchAgents/com.apple.quicklook.ui.helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What happens when you double-click a document? Processes, problems and solutions](https://eclecticlight.co/2020/05/04/what-happens-when-you-double-click-a-document-processes-problems-and-solutions/) (The Eclectic Light Company, 2020-05-04): Follows a document double-click through the macOS 10.15 log, including this helper's part.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- Its files on disk

## Discuss QuickLookUIHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about QuickLookUIHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=QuickLookUIHelper%3A%20&process=QuickLookUIHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22QuickLookUIHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/quicklookuihelper.md)
