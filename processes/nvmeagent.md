---
name: "NVMeAgent"
summary: "Lets macOS show notifications about NVMe devices, the solid state storage in many Macs."
summary_basis: documented
path: "/usr/libexec/NVMeAgent"
kind: agent
launchd_labels: ["com.apple.NVMeAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NVMeAgent

Lets macOS show notifications about NVMe devices, the solid state storage in many Macs.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Notifications about NVMe devices |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about NVMeAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NVMeAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NVMeAgent%3A%20&process=NVMeAgent) |

## What it does

launchd starts it as an agent for the logged-in user; Apple's man page says it is not meant to be run directly, and its one private entitlement is for system notifications. It probably shows Apple's documented SSD alert "Storage in This Mac Needs Service", which appears when the count of bad memory blocks rises, but no source found names it.

**History.** First appeared in macOS 10.13, per the man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.NVMeAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/NVMeAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- NVMe notifications would probably not appear, possibly including warnings about a failing SSD. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.NVMeAgent` (agent): `/System/Library/LaunchAgents/com.apple.NVMeAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss NVMeAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about NVMeAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NVMeAgent%3A%20&process=NVMeAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NVMeAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nvmeagent.md)
