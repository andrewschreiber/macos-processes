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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/uninstalld)

## Is uninstalld a virus?

The genuine uninstalld is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.uninstalld"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Uninstall.framework/Resources/uninstalld`.

## What does uninstalld do?

This Apple launchd daemon runs as root from the private Uninstall framework and offers two Mach services, com.apple.uninstall.service and com.apple.uninstalld. Apple has no man page for it, so its job is inferred from this and its entitlements, which cover looking up and deleting app containers, managing apps' system extensions, and private access to privacy-protected data (TCC).

**Starts.** On demand.

**History.** A community list of OS X 10.10 Yosemite launchd jobs shows com.apple.uninstalld at the same path; its first appearance is not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppBundles`, `kTCCServiceSystemPolicyAppData`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.uninstall.service`, `com.apple.uninstalld`.

<details><summary>All 4 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.MobileContainerManager.delete`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.system-extension.app-manager`

</details>

## launchd jobs

- `com.apple.uninstalld` (daemon): `/System/Library/LaunchDaemons/com.apple.uninstalld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about uninstalld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uninstalld%3A%20&process=uninstalld) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uninstalld%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
