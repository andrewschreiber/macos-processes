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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Safari, Clear History in Safari |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about SafariHistoryServiceAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariHistoryServiceAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariHistoryServiceAgent%3A%20&process=SafariHistoryServiceAgent) |

## What it does

This launch agent runs as the logged-in user, has no configuration options, and holds one private entitlement, com.apple.private.Safari.History. Apple says users should not run it manually.

**History.** Its man page is dated June 15, 2017. No source found says which macOS version introduced it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariHistoryServiceAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/SafariHistoryServiceAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- An unfinished history clear may stay unfinished until something else starts the history service. (inferred)

## Why it gets busy

- Probably an unfinished Safari history clear that has to be completed. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.Safari.History`

</details>

## launchd jobs

- `com.apple.SafariHistoryServiceAgent` (agent): `/System/Library/LaunchAgents/com.apple.SafariHistoryServiceAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss SafariHistoryServiceAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SafariHistoryServiceAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariHistoryServiceAgent%3A%20&process=SafariHistoryServiceAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariHistoryServiceAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/safarihistoryserviceagent.md)
