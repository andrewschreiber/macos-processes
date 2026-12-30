---
name: "transparencyStaticKey"
summary: "Handles pinning setup for Messages, probably the part of iMessage Contact Key Verification where two people compare codes and save keys."
summary_basis: inferred
path: "/usr/libexec/transparencyStaticKey"
kind: agent
launchd_labels: ["com.apple.transparencyStaticKey"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# transparencyStaticKey

Handles pinning setup for Messages, probably the part of iMessage Contact Key Verification where two people compare codes and save keys.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/transparencystatickey)

## Why it gets busy

- Probably wakes when an IDS message about account key pinning arrives, as one of its launchd Mach services is named for that. (inferred)

## Is transparencyStaticKey a virus?

The genuine transparencyStaticKey is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.transparencyStaticKey"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/transparencyStaticKey`.

## Can I disable transparencyStaticKey?

- Probably the live code comparison for verifying a contact in Messages. No source describes what happens without this process. (inferred)

**Supported way to turn it off.** System Settings \> your name \> Contact Key Verification \> Verification in iMessage controls the feature it probably serves. No source says that turning it off stops the process.

## What does transparencyStaticKey do?

Apple's man page calls it the transparency static key pinning daemon, not meant to be invoked directly; it runs as a launchd agent for the logged-in user. No Apple page found names it together with Contact Key Verification, so that link is inferred from the man page, its Mach service names (for IDS and account key pinning) and the Transparency framework.

**Starts.** On demand.

**Connected with.** Messages, iMessage Contact Key Verification.

**History.** The man page is dated October 5, 2022. Apple requires macOS 14.2 or later for iMessage Contact Key Verification, the feature it probably serves.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 17, among them protected system storage (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.private.alloy.keytransparency.accountkey.pinning-idswake`, `com.apple.transparencyd.ids`.
- **Network:** Probably exchanges pinning messages through Apple's identity service (IDS) and push notification service. Its entitlements allow both, plus outgoing network connections. No source lists the servers it contacts.

<details><summary>All 17 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.SFAnalytics`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.private.ids.session`
- `com.apple.private.ids.session-private`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.developer.hardened-process`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.transparencyd.ids-support`

</details>

## launchd jobs

- `com.apple.transparencyStaticKey` (agent): `/System/Library/LaunchAgents/com.apple.transparencyStaticKey.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about transparencyStaticKey](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=transparencyStaticKey%3A%20&process=transparencyStaticKey) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22transparencyStaticKey%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
