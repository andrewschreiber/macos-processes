---
name: "syncuid"
summary: "Probably the user interface helper for Sync Services, Apple's old framework for syncing data between apps, devices and computers."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SyncServicesUI.framework/Versions/Current/Resources/syncuid.app/Contents/MacOS/syncuid"
kind: agent
launchd_labels: ["com.apple.syncservices.uihandler"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# syncuid

Probably the user interface helper for Sync Services, Apple's old framework for syncing data between apps, devices and computers.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/syncuid)

## Is syncuid a virus?

The genuine syncuid is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.syncservices.syncuid"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SyncServicesUI.framework/Versions/Current/Resources/syncuid.app/Contents/MacOS/syncuid`.

## Can I disable syncuid?

- Sync Services windows or alerts would probably not appear. (inferred)

## What does syncuid do?

An app bundle in the private SyncServicesUI framework that uses AppKit; a per-user launchd agent provides its Mach service, com.apple.syncservices.uihandler, so it probably starts when another process contacts that service. No Apple page describing it was found.

**Starts.** On demand.

**Connected with.** Sync Services.

**History.** Apple's Sync Services guide is marked as deprecated in Mac OS X 10.7 and advises against new development, but syncuid is still present in macOS 27.3.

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
- **Entitlements:** 3, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.syncservices.uihandler`.

<details><summary>All 3 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.allow-weak-reply-port`
- `com.apple.security.application-groups`

</details>

## launchd jobs

- `com.apple.syncservices.uihandler` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.syncservices.uihandler.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about syncuid](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=syncuid%3A%20&process=syncuid) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22syncuid%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
