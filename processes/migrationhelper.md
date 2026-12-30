---
name: "migrationhelper"
summary: "Probably does per-user work for Migration Assistant, which moves accounts, apps, documents and settings to a Mac. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SystemMigrationNetwork.framework/Resources/migrationhelper"
kind: agent
launchd_labels: ["com.apple.installandsetup.migrationhelper.user"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# migrationhelper

Probably does per-user work for Migration Assistant, which moves accounts, apps, documents and settings to a Mac. Apple does not document it.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/migrationhelper)

## Is migrationhelper a virus?

The genuine migrationhelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.migrationhelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SystemMigrationNetwork.framework/Resources/migrationhelper`.

## What does migrationhelper do?

This launchd agent runs as the logged-in user, offers the Mach service com.apple.installandsetup.migrationhelper, and sits inside Apple's private SystemMigrationNetwork framework with an entitlement for a client of the system migration daemon. Its other entitlements and frameworks cover online accounts, keychain items, calendars, Mail, contacts and Wi-Fi, which suggests it handles account and settings data, but no source found confirms the exact tasks.

**Starts.** On demand.

**Connected with.** Migration Assistant.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27. In 13 at `/System/Library/PrivateFrameworks/SystemMigration.framework/Versions/A/Resources/migrationhelper`
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, reminders, all files (Full Disk Access).
- **Entitlements:** 17, among them private user data (2), security controls (1), credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.installandsetup.migrationhelper`.

<details><summary>All 17 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.syncclient`
- `com.apple.private.tcc.allow`

**Security controls**

- `com.apple.private.amfi.version-restriction`

**Credentials and keys**

- `com.apple.private.corewifi.keychain`
- `keychain-access-groups`

**Other**

- `application-identifier`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.corewifi`
- `com.apple.private.iaaccounts`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.storagekitd.destructive`
- `com.apple.private.systemmigration.daemonclient`
- `com.apple.private.systempreferences`
- `com.apple.securebackupd.access`
- `com.apple.security.application-groups`

</details>

## launchd jobs

- `com.apple.installandsetup.migrationhelper.user` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.installandsetup.migrationhelper.user.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about migrationhelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=migrationhelper%3A%20&process=migrationhelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22migrationhelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
