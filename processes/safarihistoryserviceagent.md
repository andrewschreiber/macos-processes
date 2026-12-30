---
name: "SafariHistoryServiceAgent"
summary: "Starts Safari's history service to finish clearing browsing history if a clear was left unfinished."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/SafariHistoryServiceAgent"
kind: agent
launchd_labels: ["com.apple.SafariHistoryServiceAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafariHistoryServiceAgent

Starts Safari's history service to finish clearing browsing history if a clear was left unfinished.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/safarihistoryserviceagent)

## Why it gets busy

- Probably an unfinished Safari history clear that has to be completed. (inferred)

## Is SafariHistoryServiceAgent a virus?

The genuine SafariHistoryServiceAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariHistoryServiceAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/SafariHistoryServiceAgent`.

## Can I disable SafariHistoryServiceAgent?

- An unfinished history clear may stay unfinished until something else starts the history service. (inferred)

## What does SafariHistoryServiceAgent do?

This launch agent runs as the logged-in user, has no configuration options, and holds one private entitlement, com.apple.private.Safari.History. Apple says users should not run it manually.

**Starts.** Restarted under conditions.

**Connected with.** Safari, Clear History in Safari.

**History.** Its man page is dated June 15, 2017. No source found says which macOS version introduced it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.Safari.History`

</details>

## launchd jobs

- `com.apple.SafariHistoryServiceAgent` (agent): `/System/Library/LaunchAgents/com.apple.SafariHistoryServiceAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SafariHistoryServiceAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariHistoryServiceAgent%3A%20&process=SafariHistoryServiceAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariHistoryServiceAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
