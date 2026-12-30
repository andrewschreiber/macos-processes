---
name: "SelectPerson_iOS"
summary: "Probably the extension for picking which person a Contacts widget shows; Apple does not document it."
summary_basis: inferred
path: "/System/Library/CoreServices/PeopleViewService.app/Contents/PlugIns/SelectPerson_iOS.appex/Contents/MacOS/SelectPerson_iOS"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SelectPerson\_iOS

Probably the extension for picking which person a Contacts widget shows; Apple does not document it.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Contacts widgets (probable) |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about SelectPerson\_iOS](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SelectPerson_iOS%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SelectPerson_iOS%3A%20&process=SelectPerson_iOS) |

## What it does

It sits inside PeopleViewService.app, a system app in CoreServices, and loads the Intents, WidgetKit, Contacts and PeopleUI frameworks, which fits a person picker for widget settings. Its entitlements cover Contacts data, Family Sharing data and the system store of activity knowledge, but do not show what it reads in practice.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PeopleViewService.SelectPerson-iOS"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PeopleViewService.app/Contents/PlugIns/SelectPerson_iOS.appex/Contents/MacOS/SelectPerson_iOS`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Choosing or changing a Contacts widget's person would probably fail. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 20, among them private user data (2), protected system storage (1), credentials and keys (1), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.coreduet_knowledge_store`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.Contacts.database-allow`, `com.apple.authkit.client.internal`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coreduetd.people`, `com.apple.developer.associated-domains`, `com.apple.itunesstored.private`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.familycircle`, `com.apple.private.swc.system-app`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.springboard.opensensitiveurl`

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
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss SelectPerson\_iOS

Seen it use too much CPU, or know what is missing here? [Open an issue about SelectPerson\_iOS](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SelectPerson_iOS%3A%20&process=SelectPerson_iOS) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SelectPerson_iOS%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/selectperson_ios.md)
