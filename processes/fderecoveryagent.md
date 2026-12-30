---
name: "FDERecoveryAgent"
summary: "Sends encrypted FileVault recovery key information to Apple if you chose to store the key there and the first attempt failed."
summary_basis: documented
path: "/usr/libexec/FDERecoveryAgent"
kind: daemon
launchd_labels: ["com.apple.security.FDERecoveryAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FDERecoveryAgent

Sends encrypted FileVault recovery key information to Apple if you chose to store the key there and the first attempt failed.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | FileVault, FileVault recovery key, FileVault unlock with an iCloud account |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about FDERecoveryAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FDERecoveryAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FDERecoveryAgent%3A%20&process=FDERecoveryAgent) |

## What it does

Apple's man page calls it the Full Disk Encryption Key Recovery Transmission Agent; its launchd job runs as root and is set to start at load. The man page still describes CoreStorage, so it may not match current macOS in every detail.

**History.** Its man page is dated January 17, 2011.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FDERecoveryAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/FDERecoveryAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- If the first attempt to send the information failed, the retry would probably not happen, and Apple might not hold what it needs to help you unlock the disk. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> FileVault. When turning FileVault on, "Create a recovery key and do not use my iCloud account" leaves the key with you; lose both it and your login password, and your files are lost.

## Why it gets busy

- Recovery key information could not be sent to Apple when that option was first selected. ([documented](https://www.unix.com/man-page/mojave/8/fderecoveryagent/))

## What it can reach

- **Entitlements:** none.
- **Network:** Connects to Apple, according to its man page, which does not name the servers.

## Files

- `/System/Library/LaunchDaemons/com.apple.security.FDERecoveryAgent.plist`: The launchd job that starts it, and the only file its man page lists. ([source](https://www.unix.com/man-page/mojave/8/fderecoveryagent/))

## Management profile keys

- `com.apple.security.FDERecoveryKeyEscrow`: Encrypts the FileVault personal recovery key with the organization's certificate so the MDM server can collect it. Apple's page does not mention this process or how the payload affects it. ([source](https://developer.apple.com/documentation/devicemanagement/fderecoverykeyescrow.md))

## launchd jobs

- `com.apple.security.FDERecoveryAgent` (daemon): `/System/Library/LaunchDaemons/com.apple.security.FDERecoveryAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss FDERecoveryAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about FDERecoveryAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FDERecoveryAgent%3A%20&process=FDERecoveryAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FDERecoveryAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fderecoveryagent.md)
