---
name: "corestoragehelperd"
summary: "Probably a root helper linking CoreStorage, Apple's older volume manager, with EFILogin's FileVault startup login data; undocumented by Apple."
summary_basis: inferred
path: "/usr/libexec/corestoragehelperd"
kind: daemon
launchd_labels: ["com.apple.corestorage.corestoragehelperd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corestoragehelperd

Probably a root helper linking CoreStorage, Apple's older volume manager, with EFILogin's FileVault startup login data; undocumented by Apple.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about corestoragehelperd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corestoragehelperd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corestoragehelperd%3A%20&process=corestoragehelperd) |

## What it does

launchd keeps it alive with one Mach service, com.apple.corestorage.corestoragehelperd; its only entitlement, com.apple.private.efilogin-helper, suggests that it talks to the separate efilogin-helper process. It links EFILogin, OpenDirectory and Security, so it probably handles user accounts and credentials, but no source found confirms the exact task.

**History.** A third-party list of OS X 10.10 Yosemite launchd jobs shows it with the same label and path, and macOS 27.3 still includes it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corestoragehelperd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/corestoragehelperd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.corestorage.corestoragehelperd`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.efilogin-helper`

</details>

## launchd jobs

- `com.apple.corestorage.corestoragehelperd` (daemon): `/System/Library/LaunchDaemons/com.apple.corestorage.corestoragehelperd.plist`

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

## Discuss corestoragehelperd

Seen it use too much CPU, or know what is missing here? [Open an issue about corestoragehelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corestoragehelperd%3A%20&process=corestoragehelperd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corestoragehelperd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/corestoragehelperd.md)
