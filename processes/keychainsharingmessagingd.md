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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Passwords app, Shared password and passkey groups |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about keychainsharingmessagingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22keychainsharingmessagingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=keychainsharingmessagingd%3A%20&process=keychainsharingmessagingd) |

## What it does

This launchd agent runs as the logged-in user, and its entitlements let it send urgent messages and act as the invitation notifier for keychain sharing (kcsharing). Apple has no man page for it, no page opened for this entry describes its job, and the link to shared password groups is inferred from the entitlements.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.keychainsharingmessagingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/keychainsharingmessagingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shared password group invitations would probably not be sent or announced on this Mac. (inferred)

## What it can reach

- **Entitlements:** 5, among them credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.keychainsharingmessagingd`.
- **Network:** Probably exchanges messages through IDS, as it holds IDS registration and messaging entitlements; the exact hosts are not known.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.keychain.kcsharing.invitation.notifier`

**Network and iCloud:** `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.registration`

**Other:** `com.apple.developer.hardened-process`

</details>

## launchd jobs

- `com.apple.keychainsharingmessagingd` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.keychainsharingmessagingd.plist`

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
- Its files on disk

## Discuss keychainsharingmessagingd

Seen it use too much CPU, or know what is missing here? [Open an issue about keychainsharingmessagingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=keychainsharingmessagingd%3A%20&process=keychainsharingmessagingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22keychainsharingmessagingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/keychainsharingmessagingd.md)
