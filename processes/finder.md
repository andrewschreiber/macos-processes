---
name: "Finder"
summary: "The Mac's file manager shows files, folders, connected drives and servers in windows, where you open and organize them."
summary_basis: documented
path: "/System/Library/CoreServices/Finder.app/Contents/MacOS/Finder"
kind: agent
launchd_labels: ["com.apple.Finder"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Finder

The Mac's file manager shows files, folders, connected drives and servers in windows, where you open and organize them.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/finder)

## Why it gets busy

- Selecting many images in Gallery view or scrolling large icons in Icon view grows memory, as thumbnails stay cached. Tested on macOS Sonoma. ([eclecticlight.co](https://eclecticlight.co/2023/12/20/the-finder-doesnt-leak-memory-but-fills-it-with-cached-thumbnails/), reported)
- Opening folders on an SMB share, as the Finder collects and compares metadata to decide how to show the contents. ([support.apple.com](https://support.apple.com/102064), documented)

**Normal or not?** High memory use after browsing many images can be normal. Apple, quoted by The Eclectic Light Company in 2023, called it cached thumbnails, not a leak, purged after two or three days without use, or sooner under memory pressure.

## What you can do

- If an app stops responding, press Option-Command-Esc, select it, then click Force Quit (or Relaunch). **Risk:** May skip normal quit steps, such as saving changes. ([support.apple.com](https://support.apple.com/en-mt/102586), documented)
- If memory stays high after image browsing, relaunch the Finder from the Force Quit window. Closing its window did not free the memory in tests on Sonoma. **Risk:** You often lose your place in a large image collection. ([eclecticlight.co](https://eclecticlight.co/2023/11/23/another-finder-memory-leak-in-sonoma/), reported)
- For slow SMB folders, run: defaults write com.apple.desktopservices DSDontWriteNetworkStores -bool TRUE. Then log out and back in. Use FALSE to undo it. **Risk:** These folders show only basic information in alphanumeric order, and saved folder views on the shares are not used. ([support.apple.com](https://support.apple.com/102064), documented)
- If Finder settings seem damaged, move ~/Library/Preferences/com.apple.finder.plist to the Desktop, then restart the Mac (advice from 2015). **Risk:** Finder preferences must be set again. Keep the moved file as a backup. ([osxdaily.com](https://osxdaily.com/2015/04/10/fix-finder-problems-mac-os-x), reported)

## Is Finder a virus?

The genuine Finder is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.finder"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Finder.app/Contents/MacOS/Finder`.

## Can I disable Finder?

- Finder windows close, and you cannot manage files in them until it runs again. (inferred)
- A copy, move or rename in progress can be interrupted. (inferred)

## What does Finder do?

Apple says it is always open; it runs as the logged-in user, and its launchd job keeps it alive. Other software can change its interface with Finder Sync plugins.

**Starts.** Restarted under conditions.

**Connected with.** Finder windows and sidebar, Desktop icons, Trash, iCloud Drive in the sidebar, Connect to Server.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 57 MB |
| CPU time, idle desktop | 0.2 s in 30 minutes, 3.41 s in the first hour after startup |
| Wakeups, idle desktop | 122 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, `kTCCServiceAppleEvents`, calendars, sending keyboard and mouse events, reminders, screen recording, all files (Full Disk Access), `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 110, among them private user data (7), protected system storage (1), security controls (2), credentials and keys (1), kernel and hardware (3), Network and iCloud (3). They show what it may do, not what it does.
- **Network:** Connect to Server reaches file servers on the local network or the internet. On SMB shares, the Finder reads folder contents and metadata.

<details><summary>All 110 entitlements</summary>

**Private user data**

- `com.apple.private.contactsui`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.mobilesync`

**Security controls**

- `com.apple.private.syspolicy.gatekeeper-block-bypass`
- `com.apple.private.syspolicy.gatekeeper-override`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.driverkit.driver-access`
- `com.apple.private.hid.client.event-dispatch.internal`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-extended-share-access`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.network.socket-delegate`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.amp.devices.client`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.system`
- `com.apple.campo-client`
- `com.apple.developer.associated-domains`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.dock.add-item`
- `com.apple.feedbackd.remote-evaluation`
- `com.apple.filederivatives.derive`
- `com.apple.filederivatives.ocr`
- `com.apple.fileprovider.acl-read`
- `com.apple.fileprovider.enumerate`
- `com.apple.fileprovider.extension-host`
- `com.apple.fileprovider.fetch-url`
- `com.apple.imdpersistence.IMDPersistenceAgent-Syndication`
- `com.apple.internal.fileprovider.sync-root-management`
- `com.apple.launchservices.changeurlschemehandler`
- `com.apple.private.ArchiveService.XPC`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.CloudSharing.SPI`
- `com.apple.private.IMCore.share-extension-recipient-access`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileContainerManager.unrestrictedPersona`
- `com.apple.private.SmartNameSuggestions.Service`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.admin.writeconfig.enable-sharing`
- `com.apple.private.airdrop.client`
- `com.apple.private.airdrop.discovery`
- `com.apple.private.airdrop.settings`
- `com.apple.private.apfs.get-graft-info`
- `com.apple.private.applemediaservices`
- `com.apple.private.application-service-browse`
- `com.apple.private.backupd.session`
- `com.apple.private.biome.writer`
- `com.apple.private.canmodifysharepoints`
- `com.apple.private.clouddocs.can-infer-session-from-url`
- `com.apple.private.clouddocs.rfa-notification-handling`
- `com.apple.private.communicationsfilter`
- `com.apple.private.coreservices.canaccessanysharedfilelist`
- `com.apple.private.coreservices.canmanagebackgroundtasks`
- `com.apple.private.coreservices.useractivityd.sharedpasteboard`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.desktopservices.ImageConversionService.XPC`
- `com.apple.private.diskarbitrationd.disk_set_adoption`
- `com.apple.private.dmd.policy`
- `com.apple.private.ecosystem.unsupportedapplicationlist`
- `com.apple.private.fileprovider.launch-items-permissions-repair`
- `com.apple.private.foundation.filecoordination-debug`
- `com.apple.private.iaaccounts`
- `com.apple.private.ind.client`
- `com.apple.private.interstellar.data-access`
- `com.apple.private.launchservices.allowedtosetlauncheraudittoken`
- `com.apple.private.launchservices.changedefaulthandlers`
- `com.apple.private.launchservices.changeurlschemehandler`
- `com.apple.private.launchservices.disclaimroleasparentapplication`
- `com.apple.private.librarian.can-get-application-info`
- `com.apple.private.librarian.container-proxy`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.metadata.exattrs`
- `com.apple.private.persona.adopt.any`
- `com.apple.private.personas.propagate`
- `com.apple.private.pluginkit.persona`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screencapturekit.noprompt`
- `com.apple.private.screencapturekit.sharingsessionsystemui`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.security.user-intent-authority`
- `com.apple.private.skylight.plugin-power`
- `com.apple.private.sociallayer.highlights`
- `com.apple.private.spotlight.search.internal`
- `com.apple.private.storagekitd.destructive`
- `com.apple.private.swc.system-app`
- `com.apple.private.system-extension.app-manager`
- `com.apple.private.widget-observer`
- `com.apple.private.windowmanager.desktopwindowowner`
- `com.apple.security.application-groups`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.sharing.airdrop.service`
- `com.apple.shortcuts.contextual-actions-client`
- `com.apple.spotlight.documentunderstanding.entitledattributes`
- `com.apple.spotlight.entitledattributes`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.wifi.priority.id`
- `com.apple.wifi.priority.internal`
- `com.apple.wifi.set_power`
- `com.apple.wlan.authentication`

</details>

## Files

- `~/Library/Preferences/com.apple.finder.plist`: User's Finder preferences; removing it resets them. ([source](https://osxdaily.com/2015/04/10/fix-finder-problems-mac-os-x))
- `.DS_Store`: Hidden file in folders that holds folder settings, icon locations and Finder comments. The Finder recreates it after deletion. ([source](https://eclecticlight.co/2023/05/31/ghosts-in-the-machine-ds_store-files/))

## Management profile keys

- `InterfaceLevel (com.apple.finder)`: Appears as Full in Apple's example Finder profile, but the page does not describe it. ([source](https://developer.apple.com/documentation/devicemanagement/finder.md))
- `ProhibitConnectTo (com.apple.finder)`: When true, blocks Connect to Server. ([source](https://developer.apple.com/documentation/devicemanagement/finder.md))
- `ProhibitGoToFolder (com.apple.finder)`: When true, blocks Go to Folder, which opens a location by its path. ([source](https://developer.apple.com/documentation/devicemanagement/finder.md))

## launchd jobs

- `com.apple.Finder` (agent): `/System/Library/LaunchAgents/com.apple.Finder.plist`

## Security history

- [CVE-2025-43348](https://support.apple.com/en-us/125634), fixed in macOS Tahoe 26.1: An app may bypass Gatekeeper checks.

- MITRE ATT&CK [T1564.001](https://attack.mitre.org/techniques/T1564/001/) (targeted): Files on macOS can also be marked with the UF\_HIDDEN flag which prevents them from being seen in Finder.app, but still allows them to be seen in Terminal.app.

## Discussion elsewhere

1. [The Finder doesn't leak memory, but fills it with cached thumbnails](https://eclecticlight.co/2023/12/20/the-finder-doesnt-leak-memory-but-fills-it-with-cached-thumbnails/) (The Eclectic Light Company, 2023-12-20): Tests on macOS 14.2 and Apple's reply explain why Finder memory grows and when it is released.
2. [Another Finder memory leak in Sonoma](https://eclecticlight.co/2023/11/23/another-finder-memory-leak-in-sonoma/) (The Eclectic Light Company, 2023-11-23): Reproduces the growth in Icon view, also on macOS 13.6 and 12.6.1. The author later called it caching.
3. [Finder memory leak in macOS Sonoma 14.1.1](https://eclecticlight.co/2023/11/20/finder-memory-leak-in-macos-sonoma-14-1-1/) (The Eclectic Light Company, 2023-11-20): First report, measuring memory growth in Gallery view. Read it with the December follow-up.
4. [Adjust SMB browsing behavior in macOS](https://support.apple.com/102064) (Apple Support): Apple explains how the Finder loads SMB folders and how to change it.
5. [Ghosts in the machine: .DS\_Store files](https://eclecticlight.co/2023/05/31/ghosts-in-the-machine-ds_store-files/) (The Eclectic Light Company, 2023-05-31): Explains what .DS\_Store files hold, when they are written, and why they come back.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about Finder](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Finder%3A%20&process=Finder) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Finder%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
