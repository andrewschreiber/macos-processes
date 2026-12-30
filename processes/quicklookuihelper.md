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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/quicklookuihelper)

## Why it gets busy

- Double-clicking a document in the Finder started it in the macOS 10.15 log, which explains a launch, not heavy use. ([eclecticlight.co](https://eclecticlight.co/2020/05/04/what-happens-when-you-double-click-a-document-processes-problems-and-solutions/), reported)

**Normal or not?** On macOS 10.15, it usually started in the log right after you double-clicked a document, according to Eclectic Light.

## Is QuickLookUIHelper a virus?

The genuine QuickLookUIHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.ui.helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Quartz.framework/Frameworks/QuickLookUI.framework/Resources/QuickLookUIHelper.app/Contents/MacOS/QuickLookUIHelper`.

## Can I disable QuickLookUIHelper?

- Quick Look previews would probably fail or be incomplete in apps that rely on it. (inferred)

## What does QuickLookUIHelper do?

It is an app bundle inside Apple's QuickLookUI framework, and launchd runs it as an agent for the logged-in user. It offers two Mach services, so other processes can contact it. It runs in the App Sandbox and has hardened process entitlements. A 2020 Eclectic Light article on macOS 10.15 says it appears to resolve a document's file type when you double-click the document in the Finder.

**Starts.** On demand.

**Connected with.** Quick Look, Finder.

**History.** In 2020, Eclectic Light reported that in macOS 10.15 Catalina it appeared to have taken over resolving a document's file type from LaunchServices.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, reminders.
- **Entitlements:** 24, among them private user data (5), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.quicklook.ui.helper`, `com.apple.quicklook.ui.helper.active`.
- **Network:** Its entitlements allow outgoing connections, but no source found says which servers it contacts or why.

<details><summary>All 24 entitlements</summary>

**Private user data**

- `com.apple.private.contactsui`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`
- `com.apple.security.personal-information.location`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.FaceTime.NoPrompt`
- `com.apple.developer.maps`
- `com.apple.private.cmphoto.decodeallowlist`
- `com.apple.private.dmd.policy`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.security.app-sandbox`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.hardened-process.checked-allocations.soft-mode`
- `com.apple.security.hardened-process.dyld-ro`
- `com.apple.security.hardened-process.enhanced-security-version`
- `com.apple.security.hardened-process.hardened-heap`
- `com.apple.security.hardened-process.platform-restrictions`
- `com.apple.security.temporary-exception.audio-unit-host`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## launchd jobs

- `com.apple.quicklook.ui.helper` (agent): `/System/Library/LaunchAgents/com.apple.quicklook.ui.helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [What happens when you double-click a document? Processes, problems and solutions](https://eclecticlight.co/2020/05/04/what-happens-when-you-double-click-a-document-processes-problems-and-solutions/) (The Eclectic Light Company, 2020-05-04): Follows a document double-click through the macOS 10.15 log, including this helper's part.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about QuickLookUIHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=QuickLookUIHelper%3A%20&process=QuickLookUIHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22QuickLookUIHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
