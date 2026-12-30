---
name: "PeopleWidget_macOSExtension"
summary: "Probably draws the Contacts widgets on the desktop and in Notification Center."
summary_basis: inferred
path: "/System/Library/CoreServices/PeopleViewService.app/Contents/PlugIns/PeopleWidget_macOSExtension.appex/Contents/MacOS/PeopleWidget_macOSExtension"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PeopleWidget\_macOSExtension

Probably draws the Contacts widgets on the desktop and in Notification Center.

macOS 14, 15, 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/peoplewidget_macosextension)

## Is PeopleWidget\_macOSExtension a virus?

The genuine PeopleWidget\_macOSExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.PeopleViewService.PeopleWidget-macOS"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PeopleViewService.app/Contents/PlugIns/PeopleWidget_macOSExtension.appex/Contents/MacOS/PeopleWidget_macOSExtension`.

## Can I disable PeopleWidget\_macOSExtension?

- Contacts widgets would probably stop updating or appear blank. (inferred)

**Supported way to turn it off.** No separate switch is known. To remove a Contacts widget from the desktop, click the wallpaper, choose Edit Widgets, then click its Remove button; in Notification Center, Control-click it and choose Remove Widget.

## What does PeopleWidget\_macOSExtension do?

This widget extension inside Apple's PeopleViewService app links WidgetKit, ContactsWidgetUI and PeopleUI, with entitlements for the contacts database, Family Sharing data, Find My services and the system store of people interactions. That fits Apple's description of Contacts widgets, which let you message, email or call a contact and see shared items such as calendar events, but the link is inferred, as no Apple page found names this process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Contacts widgets, Desktop widgets, Notification Center, Contacts.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.43 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 30, among them private user data (2), protected system storage (1), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.

<details><summary>All 30 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.coreduet_knowledge_store`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.icloud.fmfd.access`
- `com.apple.icloud.searchpartyd.securelocations.access`

**Other**

- `com.apple.Contacts.database-allow`
- `com.apple.authkit.client.internal`
- `com.apple.chrono.open-urls-direct`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.developer.associated-domains`
- `com.apple.itunesstored.private`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents-bundle-absolute-paths`
- `com.apple.private.coreservices.canmapbundleidtouuid`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.people`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.swc.system-app`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.springboard.openurlinbackground`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about PeopleWidget\_macOSExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PeopleWidget_macOSExtension%3A%20&process=PeopleWidget_macOSExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PeopleWidget_macOSExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
