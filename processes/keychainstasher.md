---
name: "KeychainStasher"
summary: "Temporarily holds a copy of the key that unlocks your login keychain, for securityd to store and load back later."
summary_basis: documented
path: "/usr/libexec/KeychainStasher"
kind: agent
launchd_labels: ["com.apple.security.KeychainStasher"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# KeychainStasher

Temporarily holds a copy of the key that unlocks your login keychain, for securityd to store and load back later.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Login keychain |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about KeychainStasher](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KeychainStasher%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KeychainStasher%3A%20&process=KeychainStasher) |

## What it does

Per Apple's published Security source, which may differ from macOS 27, this per-user agent keeps the master key as an item labeled "loginstash" in the data protection keychain, readable only on this device while unlocked, with syncing off. After returning the key, it tries to delete the stored copy.

**History.** Comments in Apple's published source call this agent a new stash, with securityd also storing the key in the older securityd\_service stash "during transition". The source pages read give no macOS version.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.KeychainStasher"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/KeychainStasher`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- securityd cannot store or load the login keychain key through this agent. In the published source, the operation fails only if the older securityd\_service stash fails too. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/securityd/src/kcdatabase.cpp))

## Why it gets busy

**Normal or not?** It is probably normal for it to be absent much of the time: Apple's launchd job file registers it as an on-request service and lets the system stop it under memory pressure.

## What it can reach

- **Entitlements:** 3, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.KeychainStasher`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`

**Credentials and keys:** `com.apple.private.keychain.sysbound`

**Other:** `application-identifier`

</details>

## launchd jobs

- `com.apple.security.KeychainStasher` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.security.KeychainStasher.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [KeychainStasher.m](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/keychain/KeychainStasher/KeychainStasher.m) (Apple open source (GitHub)): The agent's code: how it stores, returns and deletes the key, and which failures it logs.
2. [kcdatabase.cpp](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/securityd/src/kcdatabase.cpp) (Apple open source (GitHub)): When securityd calls the agent, and the exact log messages for stash failures.
3. [com.apple.security.KeychainStasher.sb](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/keychain/KeychainStasher/com.apple.security.KeychainStasher.sb) (Apple open source (GitHub)): The agent's sandbox profile, showing defenders what it may touch.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss KeychainStasher

Seen it use too much CPU, or know what is missing here? [Open an issue about KeychainStasher](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KeychainStasher%3A%20&process=KeychainStasher) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KeychainStasher%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/keychainstasher.md)
