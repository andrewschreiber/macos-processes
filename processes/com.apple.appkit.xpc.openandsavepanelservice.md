---
name: "com.apple.appkit.xpc.openAndSavePanelService"
summary: "Draws Open and Save dialogs in a separate process and gives sandboxed apps access to the files or folders you choose."
summary_basis: documented
path: "/System/Library/Frameworks/AppKit.framework/Versions/C/XPCServices/com.apple.appkit.xpc.openAndSavePanelService.xpc/Contents/MacOS/com.apple.appkit.xpc.openAndSavePanelService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.appkit.xpc.openAndSavePanelService

Draws Open and Save dialogs in a separate process and gives sandboxed apps access to the files or folders you choose.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/com.apple.appkit.xpc.openandsavepanelservice)

## Why is com.apple.appkit.xpc.openAndSavePanelService using so much CPU?

- On macOS 26.1, items in the top level of iCloud Drive made panels lag badly; the report points to the FileProvider subsystem. ([developer.apple.com](https://developer.apple.com/forums/thread/806709), reported)
- Very large numbers of DEVONthink tags: users in a 2020 thread, one with close to 20,000, saw slow or frozen panels. ([discourse.devontechnologies.com](https://discourse.devontechnologies.com/t/openandsavepanelservice-freezes-and-uses-substantial-cpu-88/56642?page=2), reported)

## What you can do

- If dialogs lag on macOS 26.1, update: an Apple engineer said the iCloud Drive bug should be fixed as of macOS 26.2 beta 2. **Risk:** May affect older apps. We found no confirmation for the final 26.2 release. ([developer.apple.com](https://developer.apple.com/forums/thread/806709), reported)
- To stay on 26.1, move items from the top level of iCloud Drive into a folder such as Documents. **Risk:** Aliases, scripts and recent file lists may not find the moved items. ([developer.apple.com](https://developer.apple.com/forums/thread/806709), reported)
- On 26.1, turn off Desktop & Documents Folders in the iCloud Drive settings. **Risk:** Desktop and Documents stop syncing to other devices. Check where your files are before and after. One writer saw the lag return after turning it back on. ([bgr.com](https://bgr.com/2024640/macos-tahoe-slow-file-browser-bug-fix), reported)
- If you have thousands of DEVONthink tags, exclude that database from Spotlight indexing or remove unneeded tags. **Risk:** Spotlight no longer finds that database's items. Removed tags are lost without a backup. ([discourse.devontechnologies.com](https://discourse.devontechnologies.com/t/openandsavepanelservice-freezes-and-uses-substantial-cpu-88/56642?page=2), reported)

## Is com.apple.appkit.xpc.openAndSavePanelService a virus?

The genuine com.apple.appkit.xpc.openAndSavePanelService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appkit.xpc.openAndSavePanelService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AppKit.framework/Versions/C/XPCServices/com.apple.appkit.xpc.openAndSavePanelService.xpc/Contents/MacOS/com.apple.appkit.xpc.openAndSavePanelService`.

## Can I disable com.apple.appkit.xpc.openAndSavePanelService?

- Apps that use the standard panels probably cannot show Open and Save dialogs. (inferred)
- In Firefox on macOS 10.15, file dialogs failed until the Flash plugin's sandbox allowed access to this service and two others. ([bugzilla.mozilla.org](https://bugzilla.mozilla.org/show_bug.cgi?id=1578907), reported)

## What does com.apple.appkit.xpc.openAndSavePanelService do?

This AppKit XPC service appears as Open and Save Panel Service. Choosing a folder also gives access to everything nested in it, and because access counts as user intent, it bypasses the Files & Folders privacy controls.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Open dialog in apps, Save and Save As dialogs, File upload and attachment pickers, iCloud Drive folders in Open and Save dialogs.

**History.** Since macOS 10.15, Open panels run in a separate process for every app, not only sandboxed ones.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, keyboard and mouse events, media library, photos, all files (Full Disk Access).
- **Entitlements:** 45, among them private user data (5). They show what it may do, not what it does.

<details><summary>All 45 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.developer.group-session`
- `com.apple.feedbackd.remote-evaluation`
- `com.apple.fileprovider.extension-host`
- `com.apple.imdpersistence.IMDPersistenceAgent-Syndication`
- `com.apple.mobile.keybagd.UserManager.sync`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileContainerManager.unrestrictedPersona`
- `com.apple.private.SmartNameSuggestions.Service`
- `com.apple.private.allow-weak-reply-port`
- `com.apple.private.apfs.get-graft-info`
- `com.apple.private.clouddocs.can-infer-session-from-url`
- `com.apple.private.communicationsfilter`
- `com.apple.private.coreservices.canaccessanysharedfilelist`
- `com.apple.private.defaults-impersonate`
- `com.apple.private.dmd.policy`
- `com.apple.private.ind.client`
- `com.apple.private.interstellar.data-access`
- `com.apple.private.launchservices.disclaimroleasparentapplication`
- `com.apple.private.librarian.container-proxy`
- `com.apple.private.metadata.exattrs`
- `com.apple.private.personas.propagate`
- `com.apple.private.photolibraryd.read-access`
- `com.apple.private.pluginkit.persona`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.security.sandbox-manager`
- `com.apple.private.security.user-intent-authority`
- `com.apple.private.sociallayer.highlights`
- `com.apple.private.spotlight.search.internal`
- `com.apple.private.viewbridge.service.forward-keyboard-events.accessory-view`
- `com.apple.private.viewbridge.window.child.transparent`
- `com.apple.private.viewbridge.window.level`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.spotlight.entitledattributes`
- `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `~/Library/Preferences/com.apple.appkit.xpc.openAndSavePanelService.plist`: Preferences file, as named in user reports. ([source](https://discussionskorea.apple.com/thread/256354624))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macOS 26.1 – Severe lag in Open/Save panels when iCloud Drive root contains any items (FileProvider v3 regression)](https://developer.apple.com/forums/thread/806709) (Apple Developer Forums): Covers the 26.1 slowdown, a workaround, and an Apple engineer's reply.
2. [OpenAndSavePanelService freezes and uses substantial CPU (~88%)](https://discourse.devontechnologies.com/t/openandsavepanelservice-freezes-and-uses-substantial-cpu-88/56642) (DEVONtechnologies Community, 2020-06-16): Long troubleshooting thread on Catalina. Two users linked slow or frozen panels to very large numbers of DEVONthink tags.
3. [Privacy: protected folders](https://eclecticlight.co/2026/04/07/privacy-protected-folders/) (The Eclectic Light Company, 2026-04-07): Explains how user intent differs from privacy controls on protected folders.
4. [Bug 1578907](https://bugzilla.mozilla.org/show_bug.cgi?id=1578907) (Mozilla Bugzilla, 2019): Shows how Firefox fixed a sandboxed process that could not reach the service.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.appkit.xpc.openAndSavePanelService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.appkit.xpc.openAndSavePanelService%3A%20&process=com.apple.appkit.xpc.openAndSavePanelService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.appkit.xpc.openAndSavePanelService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
