---
name: "UserPictureSyncAgent"
summary: "Syncs your Mac user account picture with the picture on your own card (the Me card) in Contacts."
summary_basis: documented
path: "/System/Library/CoreServices/UserPictureSyncAgent"
kind: agent
launchd_labels: ["com.apple.UserPictureSyncAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UserPictureSyncAgent

Syncs your Mac user account picture with the picture on your own card (the Me card) in Contacts.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Users & Groups settings (login picture), Contacts (My Card) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about UserPictureSyncAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UserPictureSyncAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UserPictureSyncAgent%3A%20&process=UserPictureSyncAgent) |

## What it does

This launchd agent runs as the logged-in user, links the Contacts framework and holds private Apple entitlements for contacts and accounts; its man page says it has no configuration options and users should not run it manually. Apple's Mac User Guide says the login picture is also shown as your Apple Account picture and as My Card in Contacts.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UserPictureSyncAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UserPictureSyncAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- A new login picture would probably not carry over to your Contacts card, or a new card picture to the login picture. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 3, among them private user data (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`

**Other:** `com.apple.private.accounts.allaccounts`

</details>

## launchd jobs

- `com.apple.UserPictureSyncAgent` (agent): `/System/Library/LaunchAgents/com.apple.UserPictureSyncAgent.plist`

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

## Discuss UserPictureSyncAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about UserPictureSyncAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UserPictureSyncAgent%3A%20&process=UserPictureSyncAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UserPictureSyncAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/userpicturesyncagent.md)
