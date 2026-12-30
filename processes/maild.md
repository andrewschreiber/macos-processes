---
name: "maild"
summary: "Probably Apple Mail's background helper; it appears to handle email data and accounts for the logged-in user."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/EmailDaemon.framework/Versions/A/maild"
kind: agent
launchd_labels: ["com.apple.email.maild"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# maild

Probably Apple Mail's background helper; it appears to handle email data and accounts for the logged-in user.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/maild)

## Normal or not?

One user on macOS 14.4 saw it running all the time with very little CPU use, even with no mail app open, and returning at once after being stopped in Activity Monitor. Its presence alone is not a sign of a problem.

## Is maild a virus?

The genuine maild is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.email.maild"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/EmailDaemon.framework/Versions/A/maild`.

## What does maild do?

This launchd agent offers the Mach service com.apple.email.maild, links Apple's private mail frameworks, including IMAP, MailCore and EmailDaemon, and has entitlements for protected Mail storage, accounts and contacts. No Apple page found describes its exact job on the Mac.

**Starts.** On demand.

**Connected with.** Mail.

**History.** A 2020 security analysis published by Jamf says the iOS 13 Mail app passes data streaming to maild. A user reported it on macOS 14.4, but no source found says when it first appeared on macOS.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 325 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, reminders.
- **Entitlements:** 26, among them private user data (3), protected system storage (2), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.email.maild`.

<details><summary>All 26 entitlements</summary>

**Private user data**

- `com.apple.private.contactsui`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.Mail`
- `com.apple.rootless.storage.Mail`

**Credentials and keys**

- `keychain-access-groups`

**Other**

- `application-identifier`
- `com.apple.accounts.inactive.fullaccess`
- `com.apple.authkit.client.internal`
- `com.apple.coreduetd.context`
- `com.apple.developer.hardened-process`
- `com.apple.developer.hardened-process.hardened-heap`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.biome.pruner`
- `com.apple.private.biome.read-write`
- `com.apple.private.dnssd.resolver-override`
- `com.apple.private.parsec.default-client`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.proactive.eventtracker`
- `com.apple.security.application-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.email.maild` (agent): `/System/Library/LaunchAgents/com.apple.email.maild.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [You've Got (0-click) Mail!](https://www.jamf.com/blog/youve-got-0-click-mail/) (Jamf, 2020-04-20): Describes maild on iOS 13 and two iOS Mail flaws that the authors say do not affect macOS.
2. [Maild issues](https://web.archive.org/web/20261118131438/https://discussions.apple.com/thread/255575129) (Apple Community, archived copy): A Thunderbird user on macOS 14.4 asks why it always runs and returns after being stopped.

## What is missing

Why it gets busy, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about maild](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=maild%3A%20&process=maild) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22maild%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
