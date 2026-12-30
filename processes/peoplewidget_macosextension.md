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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Contacts widgets, Desktop widgets, Notification Center, Contacts |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about PeopleWidget\_macOSExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PeopleWidget_macOSExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PeopleWidget_macOSExtension%3A%20&process=PeopleWidget_macOSExtension) |

## What it does

This widget extension inside Apple's PeopleViewService app links WidgetKit, ContactsWidgetUI and PeopleUI, with entitlements for the contacts database, Family Sharing data, Find My services and the system store of people interactions. That fits Apple's description of Contacts widgets, which let you message, email or call a contact and see shared items such as calendar events, but the link is inferred, as no Apple page found names this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PeopleViewService.PeopleWidget-macOS"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PeopleViewService.app/Contents/PlugIns/PeopleWidget_macOSExtension.appex/Contents/MacOS/PeopleWidget_macOSExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.43 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Contacts widgets would probably stop updating or appear blank. (inferred)

**Supported way to turn it off.** No separate switch is known. To remove a Contacts widget from the desktop, click the wallpaper, choose Edit Widgets, then click its Remove button; in Notification Center, Control-click it and choose Remove Widget.

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 30, among them private user data (2), protected system storage (1), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.coreduet_knowledge_store`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.icloud.fmfd.access`, `com.apple.icloud.searchpartyd.securelocations.access`

**Other:** `com.apple.Contacts.database-allow`, `com.apple.authkit.client.internal`, `com.apple.chrono.open-urls-direct`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coreduetd.people`, `com.apple.developer.associated-domains`, `com.apple.itunesstored.private`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.coreservices.canmapbundleidtouuid`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.familycircle`, `com.apple.private.people`, `com.apple.private.suggestions.contacts`, `com.apple.private.swc.system-app`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.openurlinbackground`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss PeopleWidget\_macOSExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about PeopleWidget\_macOSExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PeopleWidget_macOSExtension%3A%20&process=PeopleWidget_macOSExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PeopleWidget_macOSExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/peoplewidget_macosextension.md)
