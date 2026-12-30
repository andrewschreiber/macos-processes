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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about DesktopServicesScriptingHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DesktopServicesScriptingHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DesktopServicesScriptingHelper%3A%20&process=DesktopServicesScriptingHelper) |

## What it does

This launchd daemon in Apple's private DesktopServicesPriv framework offers one Mach service, com.apple.DesktopServicesScriptingHelper. In one user's macOS 27.0.1 log, system policy denied its attempt to delete a file in the Trash; reports about the separately named DesktopServicesHelper may not apply here.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.desktopservices.desktopservicesscriptinghelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DesktopServicesPriv.framework/Resources/DesktopServicesScriptingHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DesktopServicesScriptingHelper`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.mobilesync`

**Other:** `com.apple.private.responsibility.set-arbitrary`, `com.apple.private.system-extension.app-manager`

</details>

## launchd jobs

- `com.apple.DesktopServicesScriptingHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.DesktopServicesScriptingHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[BUG\] Uninstalling an app moves a protected system QuickLook container into Trash, making it permanently undeletable](https://github.com/alienator88/Pearcleaner/issues/616) (GitHub, 2026-10-26): Log lines show the helper denied when deleting a protected Quick Look cache in the Trash.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss DesktopServicesScriptingHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about DesktopServicesScriptingHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DesktopServicesScriptingHelper%3A%20&process=DesktopServicesScriptingHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DesktopServicesScriptingHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/desktopservicesscriptinghelper.md)
