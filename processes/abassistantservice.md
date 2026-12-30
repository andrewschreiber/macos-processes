---
name: "ABAssistantService"
summary: "Probably a background contacts data helper used by Apple's older AddressBook framework. Apple does not document what it does."
summary_basis: inferred
path: "/System/Library/Frameworks/AddressBook.framework/Versions/A/Helpers/ABAssistantService.app/Contents/MacOS/ABAssistantService"
kind: agent
launchd_labels: ["com.apple.AddressBook.AssistantService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ABAssistantService

Probably a background contacts data helper used by Apple's older AddressBook framework. Apple does not document what it does.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/abassistantservice)

## Is ABAssistantService a virus?

The genuine ABAssistantService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ABAssistantService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AddressBook.framework/Versions/A/Helpers/ABAssistantService.app/Contents/MacOS/ABAssistantService`.

## What does ABAssistantService do?

launchd runs it as an agent for the logged-in user, offering other processes the Mach service com.apple.AddressBook.AssistantService. It links Core Data and holds a private Apple entitlement for privacy-protected access (com.apple.private.tcc.allow), but no source found says which apps call it or why.

**Starts.** On demand.

**Connected with.** Contacts.

**History.** A May 2020 macosx.com forum post lists ABAssistantService.app inside AddressBook.framework on a Mac that the poster says ran El Capitan.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AddressBook.AssistantService`.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.AddressBook.AssistantService` (agent): `/System/Library/LaunchAgents/com.apple.AddressBook.AssistantService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ABAssistantService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ABAssistantService%3A%20&process=ABAssistantService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ABAssistantService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
