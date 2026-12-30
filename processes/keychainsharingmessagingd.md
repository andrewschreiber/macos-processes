---
name: "keychainsharingmessagingd"
summary: "Probably sends and receives invitations to shared password groups in the Passwords app, using Apple's identity and messaging service (IDS)."
summary_basis: inferred
path: "/usr/libexec/keychainsharingmessagingd"
kind: agent
launchd_labels: ["com.apple.keychainsharingmessagingd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# keychainsharingmessagingd

Probably sends and receives invitations to shared password groups in the Passwords app, using Apple's identity and messaging service (IDS).

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/keychainsharingmessagingd)

## Is keychainsharingmessagingd a virus?

The genuine keychainsharingmessagingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.keychainsharingmessagingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/keychainsharingmessagingd`.

## Can I disable keychainsharingmessagingd?

- Shared password group invitations would probably not be sent or announced on this Mac. (inferred)

## What does keychainsharingmessagingd do?

This launchd agent runs as the logged-in user, and its entitlements let it send urgent messages and act as the invitation notifier for keychain sharing (kcsharing). Apple has no man page for it, no page opened for this entry describes its job, and the link to shared password groups is inferred from the entitlements.

**Starts.** On demand.

**Connected with.** Passwords app, Shared password and passkey groups.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 5, among them credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.keychainsharingmessagingd`.
- **Network:** Probably exchanges messages through IDS, as it holds IDS registration and messaging entitlements; the exact hosts are not known.

<details><summary>All 5 entitlements</summary>

**Credentials and keys**

- `com.apple.private.keychain.kcsharing.invitation.notifier`

**Network and iCloud**

- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.registration`

**Other**

- `com.apple.developer.hardened-process`

</details>

## launchd jobs

- `com.apple.keychainsharingmessagingd` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.keychainsharingmessagingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about keychainsharingmessagingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=keychainsharingmessagingd%3A%20&process=keychainsharingmessagingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22keychainsharingmessagingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
