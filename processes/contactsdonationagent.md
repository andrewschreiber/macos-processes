---
name: "contactsdonationagent"
summary: "Tracks recently used email addresses, phone numbers and locations so Maps, Messages and other apps can suggest them again."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ContactsDonation.framework/Versions/A/Support/contactsdonationagent"
kind: agent
launchd_labels: ["com.apple.contacts.donation-agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# contactsdonationagent

Tracks recently used email addresses, phone numbers and locations so Maps, Messages and other apps can suggest them again.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/contactsdonationagent)

## Is contactsdonationagent a virus?

The genuine contactsdonationagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.contacts.donation-agent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ContactsDonation.framework/Versions/A/Support/contactsdonationagent`.

## Can I disable contactsdonationagent?

- Maps, Messages and other apps would probably stop suggesting recently used details that are not in Contacts. (inferred)

## What does contactsdonationagent do?

This Apple launchd agent from the private ContactsDonation framework runs sandboxed as the logged-in user, not root, with entitlements including access to the address book and the Mac's accounts. It offers two Mach services, one for the agent and one for maintenance, and its man page says not to start it by hand.

**Starts.** On demand.

**Connected with.** Maps, Messages, Recently used addresses, phone numbers and locations.

**History.** The man page is dated January 1, 2017.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 11, among them private user data (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.contacts.donation.agent`, `com.apple.contacts.donation.maintenance`.

<details><summary>All 11 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.coretelephony.Identity.get`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.private.accounts.allaccounts`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## launchd jobs

- `com.apple.contacts.donation-agent` (agent): `/System/Library/LaunchAgents/com.apple.contacts.donation-agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about contactsdonationagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=contactsdonationagent%3A%20&process=contactsdonationagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22contactsdonationagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
