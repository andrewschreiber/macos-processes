---
name: "com.apple.Notes.IntentsExtension"
summary: "Probably lets Siri and Shortcuts work with Apple Notes, for example to create or find notes, without its main window."
summary_basis: inferred
path: "/System/Applications/Notes.app/Contents/PlugIns/com.apple.Notes.IntentsExtension.appex/Contents/MacOS/com.apple.Notes.IntentsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Notes.IntentsExtension

Probably lets Siri and Shortcuts work with Apple Notes, for example to create or find notes, without its main window.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Notes, Siri, Shortcuts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about com.apple.Notes.IntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Notes.IntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Notes.IntentsExtension%3A%20&process=com.apple.Notes.IntentsExtension) |

## What it does

This app extension inside Notes.app links Apple's Intents framework, and its entitlements cover Notes storage, iCloud containers and Spotlight internals, so it can probably read and change notes itself. No launchd job is known for it, so the system probably starts it on request.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Notes.IntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Notes.app/Contents/PlugIns/com.apple.Notes.IntentsExtension.appex/Contents/MacOS/com.apple.Notes.IntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri requests and shortcuts that reach Notes through it would probably fail. (inferred)

## Why it gets busy

- Probably a Notes action requested by Siri or a shortcut. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 32, among them private user data (2), protected system storage (1), Network and iCloud (8). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, iCloud (CloudKit) and push notifications, probably for iCloud notes. No source describes its actual traffic.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Notes`

**Network and iCloud:** `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.customAccounts`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.chronoservices`, `com.apple.developer.maps`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.corespotlight.internal`, `com.apple.private.exchangesyncd`, `com.apple.private.iaaccounts`, `com.apple.private.pluginkit.persona`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss com.apple.Notes.IntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Notes.IntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Notes.IntentsExtension%3A%20&process=com.apple.Notes.IntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Notes.IntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.notes.intentsextension.md)
