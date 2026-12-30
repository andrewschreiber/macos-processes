---
name: "uninstalld"
summary: "Probably removes installed apps and related parts, such as containers and system extensions, when another part of macOS asks."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/Uninstall.framework/Resources/uninstalld"
kind: daemon
launchd_labels: ["com.apple.uninstalld"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# uninstalld

Probably removes installed apps and related parts, such as containers and system extensions, when another part of macOS asks.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about uninstalld](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uninstalld%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uninstalld%3A%20&process=uninstalld) |

## What it does

This Apple launchd daemon runs as root from the private Uninstall framework and offers two Mach services, com.apple.uninstall.service and com.apple.uninstalld. Apple has no man page for it, so its job is inferred from this and its entitlements, which cover looking up and deleting app containers, managing apps' system extensions, and private access to privacy-protected data (TCC).

**History.** A community list of OS X 10.10 Yosemite launchd jobs shows com.apple.uninstalld at the same path; its first appearance is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.uninstalld"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Uninstall.framework/Resources/uninstalld`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppBundles`, `kTCCServiceSystemPolicyAppData`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.uninstall.service`, `com.apple.uninstalld`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.MobileContainerManager.delete`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.system-extension.app-manager`

</details>

## launchd jobs

- `com.apple.uninstalld` (daemon): `/System/Library/LaunchDaemons/com.apple.uninstalld.plist`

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

## Discuss uninstalld

Seen it use too much CPU, or know what is missing here? [Open an issue about uninstalld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uninstalld%3A%20&process=uninstalld) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uninstalld%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uninstalld.md)
