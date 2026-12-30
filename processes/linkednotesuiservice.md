---
name: "LinkedNotesUIService"
summary: "Probably shows the small Quick Note thumbnail in the screen corner when you return to a linked webpage or app item."
summary_basis: inferred
path: "/System/Library/Frameworks/PaperKit.framework/Contents/LinkedNotesUIService.app/Contents/MacOS/LinkedNotesUIService"
kind: agent
launchd_labels: ["com.apple.LinkedNotesUIService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# LinkedNotesUIService

Probably shows the small Quick Note thumbnail in the screen corner when you return to a linked webpage or app item.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/linkednotesuiservice)

## Is LinkedNotesUIService a virus?

The genuine LinkedNotesUIService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.LinkedNotesUIService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/PaperKit.framework/Contents/LinkedNotesUIService.app/Contents/MacOS/LinkedNotesUIService`.

## Can I disable LinkedNotesUIService?

- Probably the Quick Note thumbnail for linked content. (inferred)

## What does LinkedNotesUIService do?

This sandboxed helper in Apple's PaperKit framework is a launchd agent for the logged-in user, with the Mach service com.apple.synapse.backlinkindicator, a link to Apple's Synapse framework and a private Notes storage entitlement. The Quick Note connection is an inference, as no Apple document or article naming this process was found.

**Starts.** On demand.

**Connected with.** Quick Note, Notes, Safari.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27. In 13, 14, 15 at `/System/Library/PrivateFrameworks/PaperKit.framework/Contents/LinkedNotesUIService.app/Contents/MacOS/LinkedNotesUIService`
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.synapse.backlinkindicator`.

<details><summary>All 7 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.Notes`

**Other**

- `com.apple.private.appleevents.allowedtosend`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## launchd jobs

- `com.apple.LinkedNotesUIService` (agent): `/System/Library/LaunchAgents/com.apple.LinkedNotesUIService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about LinkedNotesUIService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LinkedNotesUIService%3A%20&process=LinkedNotesUIService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LinkedNotesUIService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
