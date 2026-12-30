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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/corestoragehelperd)

## Is corestoragehelperd a virus?

The genuine corestoragehelperd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.corestoragehelperd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/corestoragehelperd`.

## What does corestoragehelperd do?

launchd keeps it alive with one Mach service, com.apple.corestorage.corestoragehelperd; its only entitlement, com.apple.private.efilogin-helper, suggests that it talks to the separate efilogin-helper process. It links EFILogin, OpenDirectory and Security, so it probably handles user accounts and credentials, but no source found confirms the exact task.

**Starts.** Restarted under conditions.

**History.** A third-party list of OS X 10.10 Yosemite launchd jobs shows it with the same label and path, and macOS 27.3 still includes it.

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
- **Mach services:** `com.apple.corestorage.corestoragehelperd`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.efilogin-helper`

</details>

## launchd jobs

- `com.apple.corestorage.corestoragehelperd` (daemon): `/System/Library/LaunchDaemons/com.apple.corestorage.corestoragehelperd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about corestoragehelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corestoragehelperd%3A%20&process=corestoragehelperd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corestoragehelperd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
