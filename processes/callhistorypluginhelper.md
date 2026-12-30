---
name: "CallHistoryPluginHelper"
summary: "Probably a background helper for call history, with entitlements for protected call history storage, call history sync and contacts."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CallHistory.framework/Support/CallHistoryPluginHelper"
kind: agent
launchd_labels: ["com.apple.CallHistoryPluginHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CallHistoryPluginHelper

Probably a background helper for call history, with entitlements for protected call history storage, call history sync and contacts.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/callhistorypluginhelper)

## Normal or not?

A copy at /System/Library/PrivateFrameworks/CallHistory.framework/Support/CallHistoryPluginHelper with signing identifier com.apple.CallHistoryPluginHelper matches the macOS 27.3 component. An Apple Community user reported a "login" keychain prompt naming this helper, which alone does not show malware.

## What you can do

- If it keeps asking for the login keychain, open Keychain Access, select login, choose Edit \> Change Settings for Keychain "login", and review "Lock after" and "Lock when sleeping". Apple describes this for keychain prompts in general, not for this helper. **Risk:** Without automatic locking, the login keychain stays unlocked longer while you are logged in. ([support.apple.com](https://support.apple.com/guide/keychain-access/mac-keychain-password-kyca1242/mac), inferred)

## Is CallHistoryPluginHelper a virus?

The genuine CallHistoryPluginHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CallHistoryPluginHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CallHistory.framework/Support/CallHistoryPluginHelper`.

## What does CallHistoryPluginHelper do?

It belongs to Apple's private CallHistory framework, runs as a launchd agent for the logged-in user, offers the Mach service com.apple.CallHistoryPluginHelper, and is also entitled to some privacy-protected data. No Apple document found explains its exact job or what "plugin" means here.

**Starts.** On demand.

**Connected with.** Call history (inferred from its framework and entitlements), Contacts (inferred from its address book entitlement).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 4, among them private user data (2), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.CallHistoryPluginHelper`.

<details><summary>All 4 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.CallHistory`

**Other**

- `com.apple.CallHistory.sync.allow`

</details>

## Files

- `~/Library/Application Support/CallHistoryDB/CallHistory.storedata`: The Mac's call history database, according to a third-party decryptor project; this helper's use of it is inferred from its storage entitlement. ([source](https://awesome.ecosyste.ms/projects/github.com%252Frusq%252Fosx-callhistory-decryptor))

## launchd jobs

- `com.apple.CallHistoryPluginHelper` (agent): `/System/Library/LaunchAgents/com.apple.CallHistoryPluginHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about CallHistoryPluginHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CallHistoryPluginHelper%3A%20&process=CallHistoryPluginHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CallHistoryPluginHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
