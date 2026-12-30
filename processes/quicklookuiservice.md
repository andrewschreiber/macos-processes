---
name: "QuickLookUIService"
summary: "Renders Quick Look previews in a separate process, so Finder and other apps can show files without opening them."
summary_basis: reported
path: "/System/Library/Frameworks/QuickLookUI.framework/Versions/A/XPCServices/QuickLookUIService.xpc/Contents/MacOS/QuickLookUIService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# QuickLookUIService

Renders Quick Look previews in a separate process, so Finder and other apps can show files without opening them.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/quicklookuiservice)

## Why is QuickLookUIService using so much CPU?

- Previewing 4-channel Ogg Vorbis audio. A developer on macOS 27.3.1 logged about 103% CPU, memory growth of about 4 GB per minute, and a hang. ([developer.apple.com](https://developer.apple.com/forums/thread/866973), reported, not rechecked)
- Previewing STL 3D files in Finder: a user on macOS 10.13.6 saw its memory grow. ([discourse.mcneel.com](https://discourse.mcneel.com/t/process-quicklookuiservice-problem-macos-high-sierra-10-13-6-rhino-5-5-3/81183), reported)
- Previewing InDesign PDFs: a user in 2024 linked high memory use mainly to these. ([community.adobe.com](https://community.adobe.com/questions-671/memory-problem-with-indesign-2023-quicklook-feature-879097), reported)

## What you can do

- If previews keep crashing, force quit it. One user on macOS 13.3 said this helped only for a while. **Risk:** Open previews may close or fail, and unsaved edits in them may be lost. ([developer.apple.com](https://developer.apple.com/forums/thread/727897), reported)
- If it keeps a disk from ejecting, close all previews. One user could then free the disk only with: killall -9 QuickLookUIService **Risk:** Ends it at once for every app showing a preview; unsaved Quick Look edits may be lost. ([discussions.apple.com](https://web.archive.org/web/20261118112707/https://discussions.apple.com/thread/253929857), reported, not rechecked)
- If memory grows with one file type, such as multichannel Ogg audio in one reported case, open those files in their own app instead. **Risk:** No quick preview for those files; the bug remains. ([developer.apple.com](https://developer.apple.com/forums/thread/866973), inferred, not rechecked)
- If InDesign PDFs trigger the growth, turn off the InDesign Quick Look extension. One user said this seemed to ease some of it. **Risk:** InDesign files may lose their preview; some PDFs still used more memory afterward. ([community.adobe.com](https://community.adobe.com/questions-671/memory-problem-with-indesign-2023-quicklook-feature-879097), reported)

## Is QuickLookUIService a virus?

The genuine QuickLookUIService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.QuickLookUIService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/QuickLookUI.framework/Versions/A/XPCServices/QuickLookUIService.xpc/Contents/MacOS/QuickLookUIService`.

## Can I disable QuickLookUIService?

- Finder previews. A user on macOS 13.3 could preview only 2 or 3 pictures before the service crashed. ([developer.apple.com](https://developer.apple.com/forums/thread/727897), reported)
- Probably also previews in other apps that use QuickLookUI. (inferred)

## What does QuickLookUIService do?

It is a sandboxed XPC service inside Apple's QuickLookUI framework and links MarkupUI and ScreenTimeUI. Activity Monitor can show the client app in parentheses, for example "QuickLookUIService (Finder)".

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Quick Look (Space bar preview), Finder previews, Markup in the Quick Look window, Previews in emails and messages.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, camera, reminders.
- **Entitlements:** 34, among them private user data (6), protected system storage (1), credentials and keys (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections and Apple's maps service; no source found says which servers it contacts or when.

<details><summary>All 34 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-integrations`
- `com.apple.private.calendar.has-adopted-modern-request-access-methods`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`
- `com.apple.security.personal-information.location`

**Protected system storage**

- `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.developer.maps`
- `com.apple.mediaanalysisd.client`
- `com.apple.private.cmphoto.decodeallowlist`
- `com.apple.private.dmd.policy`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.metadata.exattrs`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.viewbridge.window.child.transparent`
- `com.apple.private.viewbridge.window.level`
- `com.apple.security.app-sandbox`
- `com.apple.security.device.camera`
- `com.apple.security.files.user-selected.read-write`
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
- `com.apple.spotlight.photos.entitledattributes`

</details>

## Security history

- [CVE-2024-44149](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to access protected user data. Apple names the component Quick Look, not this process.

## Discussion elsewhere

1. [FB25479834: QuickLookUIService leaks ~4 GB/min (11.5 GB / 110K Malloc empty regions) & deadlocks previewing 4-ch Ogg Vorbis in macOS 27.3.1 (26C91)](https://developer.apple.com/forums/thread/866973) (Apple Developer Forums, 2026): Samples and memory maps of a runaway leak and hang on macOS 27; no Apple reply when read.
2. [quickLookPin README](https://github.com/kavinluo/quickLookPin/blob/main/README.en.md) (GitHub): For developers: how an app's own unclosed preview views can leak while this service is not at fault.
3. [QuickLookUIService (Finder) constantly crashes since update to 13.3](https://developer.apple.com/forums/thread/727897) (Apple Developer Forums, 2023-04): Short report of repeated crashes after the macOS 13.3 update, with no replies.
4. [Memory problem with InDesign 2023 Quicklook feature](https://community.adobe.com/questions-671/memory-problem-with-indesign-2023-quicklook-feature-879097) (Adobe Community, 2022-11-10): Users compare memory growth from InDesign's Quick Look plugin and InDesign PDFs.
5. [QuickLookUIService prevents me from ejecting disk](https://web.archive.org/web/20261118112707/https://discussions.apple.com/thread/253929857) (Apple Community, archived copy): A user's case of it keeping an SD card busy, and what released it.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about QuickLookUIService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=QuickLookUIService%3A%20&process=QuickLookUIService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22QuickLookUIService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
