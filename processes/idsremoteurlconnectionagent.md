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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about IDSRemoteURLConnectionAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IDSRemoteURLConnectionAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IDSRemoteURLConnectionAgent%3A%20&process=IDSRemoteURLConnectionAgent) |

## What it does

This launchd agent in Apple's private IDSFoundation framework runs as the logged-in user and offers one Mach service, com.apple.idsremoteurlconnectionagent.desktop.auth. Its entitlements cover IDS messaging, remote URL connections and checking network reachability during dark wake; which programs call it, and for which requests, is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.idsfoundation.IDSRemoteURLConnectionAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IDSFoundation.framework/IDSRemoteURLConnectionAgent.app/Contents/MacOS/IDSRemoteURLConnectionAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.idsremoteurlconnectionagent.desktop.auth`.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.dark-wake-network-reachability`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.private.imcore.imremoteurlconnection`

</details>

## launchd jobs

- `com.apple.idsfoundation.IDSRemoteURLConnectionAgent` (agent): `/System/Library/LaunchAgents/com.apple.idsremoteurlconnectionagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss IDSRemoteURLConnectionAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about IDSRemoteURLConnectionAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IDSRemoteURLConnectionAgent%3A%20&process=IDSRemoteURLConnectionAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IDSRemoteURLConnectionAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/idsremoteurlconnectionagent.md)
