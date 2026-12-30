---
name: "SecureMessagingAgent"
summary: "Probably a background helper for Apple's private SecureMessaging framework that appears to register with Apple services and receive push messages."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SecureMessaging.framework/SecureMessagingAgent"
kind: agent
launchd_labels: ["com.apple.securemessagingagent"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SecureMessagingAgent

Probably a background helper for Apple's private SecureMessaging framework that appears to register with Apple services and receive push messages.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/securemessagingagent)

## Is SecureMessagingAgent a virus?

The genuine SecureMessagingAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SecureMessagingAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SecureMessaging.framework/SecureMessagingAgent`.

## What does SecureMessagingAgent do?

launchd runs it as a sandboxed, hardened agent for the logged-in user, with three Mach services: a main one, one ending in "aps" and one ending in "registration". Its entitlements also cover keychain items, and no public source found names the app or feature that uses it.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 11, among them credentials and keys (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.securemessagingagent`, `com.apple.securemessagingagent.aps`, `com.apple.securemessagingagent.registration`.
- **Network:** Its entitlements allow outgoing connections, Apple push connections and requests through Apple's identity service (IDS); the servers and data sent are not documented.

<details><summary>All 11 entitlements</summary>

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.private.aps-connection-initiate`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.security.app-sandbox`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.symptom_diagnostics.report`

</details>

## launchd jobs

- `com.apple.securemessagingagent` (agent): `/System/Library/LaunchAgents/com.apple.securemessagingagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SecureMessagingAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SecureMessagingAgent%3A%20&process=SecureMessagingAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SecureMessagingAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
