---
name: "IDSRemoteURLConnectionAgent"
summary: "Probably makes web requests for Apple's Identity Services (IDS), behind iMessage and FaceTime identity. No source found describes it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/IDSFoundation.framework/IDSRemoteURLConnectionAgent.app/Contents/MacOS/IDSRemoteURLConnectionAgent"
kind: agent
launchd_labels: ["com.apple.idsfoundation.IDSRemoteURLConnectionAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IDSRemoteURLConnectionAgent

Probably makes web requests for Apple's Identity Services (IDS), behind iMessage and FaceTime identity. No source found describes it.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/idsremoteurlconnectionagent)

## Is IDSRemoteURLConnectionAgent a virus?

The genuine IDSRemoteURLConnectionAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.idsfoundation.IDSRemoteURLConnectionAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IDSFoundation.framework/IDSRemoteURLConnectionAgent.app/Contents/MacOS/IDSRemoteURLConnectionAgent`.

## What does IDSRemoteURLConnectionAgent do?

This launchd agent in Apple's private IDSFoundation framework runs as the logged-in user and offers one Mach service, com.apple.idsremoteurlconnectionagent.desktop.auth. Its entitlements cover IDS messaging, remote URL connections and checking network reachability during dark wake; which programs call it, and for which requests, is not known.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.idsremoteurlconnectionagent.desktop.auth`.

<details><summary>All 6 entitlements</summary>

**Network and iCloud**

- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`

**Other**

- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.private.imcore.imremoteurlconnection`

</details>

## launchd jobs

- `com.apple.idsfoundation.IDSRemoteURLConnectionAgent` (agent): `/System/Library/LaunchAgents/com.apple.idsremoteurlconnectionagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about IDSRemoteURLConnectionAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IDSRemoteURLConnectionAgent%3A%20&process=IDSRemoteURLConnectionAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IDSRemoteURLConnectionAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
