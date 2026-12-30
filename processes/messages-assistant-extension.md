---
name: "Messages Assistant Extension"
summary: "Probably lets Siri and other system features send, read, or search messages in Apple's Messages app."
summary_basis: inferred
path: "/System/Applications/Messages.app/Contents/PlugIns/Messages Assistant Extension.appex/Contents/MacOS/Messages Assistant Extension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Messages Assistant Extension

Probably lets Siri and other system features send, read, or search messages in Apple's Messages app.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Messages, Siri |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about Messages Assistant Extension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Messages%20Assistant%20Extension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Messages%20Assistant%20Extension%3A%20&process=Messages%20Assistant%20Extension) |

## What it does

This app extension inside Messages.app, not a launchd job, has entitlements for a private Intents extension, the Messages database, contacts, the iMessage agent imagent, and Screen Time, which suggests that it checks communication limits. No public Apple documentation was found, so its role is inferred from these facts.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.messages.AssistantExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Messages.app/Contents/PlugIns/Messages Assistant Extension.appex/Contents/MacOS/Messages Assistant Extension`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri requests to send, read, or search messages would probably fail. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, media library, photos.
- **Entitlements:** 25, among them private user data (4), Network and iCloud (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.addressbook`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.idquery-cache`, `com.apple.private.ids.messaging`

**Other:** `com.apple.Contacts.database-allow`, `com.apple.ScreenTimeAgent.private`, `com.apple.imagent`, `com.apple.private.accounts.allaccounts`, `com.apple.private.attribution.usage-reporting-only.implicitly-assumed-identity`, `com.apple.private.dmd.emergency-mode`, `com.apple.private.dmd.policy`, `com.apple.private.imcore.imdpersistence.data-detection-access`, `com.apple.private.imcore.imdpersistence.database-access`, `com.apple.private.imcore.spi.database-access`, `com.apple.private.intents.extension`, `com.apple.private.screen-time`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`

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

## Discuss Messages Assistant Extension

Seen it use too much CPU, or know what is missing here? [Open an issue about Messages Assistant Extension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Messages%20Assistant%20Extension%3A%20&process=Messages%20Assistant%20Extension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Messages%20Assistant%20Extension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/messages-assistant-extension.md)
