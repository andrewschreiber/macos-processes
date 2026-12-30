---
name: "DesktopServicesScriptingHelper"
summary: "Probably a root helper for scripted file operations, such as deletes; Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/DesktopServicesPriv.framework/Resources/DesktopServicesScriptingHelper"
kind: daemon
launchd_labels: ["com.apple.DesktopServicesScriptingHelper"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DesktopServicesScriptingHelper

Probably a root helper for scripted file operations, such as deletes; Apple does not document it.

macOS 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/desktopservicesscriptinghelper)

## Is DesktopServicesScriptingHelper a virus?

The genuine DesktopServicesScriptingHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.desktopservices.desktopservicesscriptinghelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DesktopServicesPriv.framework/Resources/DesktopServicesScriptingHelper`.

## What does DesktopServicesScriptingHelper do?

This launchd daemon in Apple's private DesktopServicesPriv framework offers one Mach service, com.apple.DesktopServicesScriptingHelper. In one user's macOS 27.0.1 log, system policy denied its attempt to delete a file in the Trash; reports about the separately named DesktopServicesHelper may not apply here.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DesktopServicesScriptingHelper`.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.mobilesync`

**Other**

- `com.apple.private.responsibility.set-arbitrary`
- `com.apple.private.system-extension.app-manager`

</details>

## launchd jobs

- `com.apple.DesktopServicesScriptingHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.DesktopServicesScriptingHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [\[BUG\] Uninstalling an app moves a protected system QuickLook container into Trash, making it permanently undeletable](https://github.com/alienator88/Pearcleaner/issues/616) (GitHub, 2026-10-26): Log lines show the helper denied when deleting a protected Quick Look cache in the Trash.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about DesktopServicesScriptingHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DesktopServicesScriptingHelper%3A%20&process=DesktopServicesScriptingHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DesktopServicesScriptingHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
