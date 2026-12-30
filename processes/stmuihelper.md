---
name: "STMUIHelper"
summary: "Probably a UI helper for Apple's private StorageManagement framework, which likely supports the Mac storage overview. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/StorageManagement.framework/Resources/STMUIHelper.app/Contents/MacOS/STMUIHelper"
kind: agent
launchd_labels: ["com.apple.STMUIHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# STMUIHelper

Probably a UI helper for Apple's private StorageManagement framework, which likely supports the Mac storage overview. Apple does not document it.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/stmuihelper)

## Is STMUIHelper a virus?

The genuine STMUIHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.STMFramework.UIHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StorageManagement.framework/Resources/STMUIHelper.app/Contents/MacOS/STMUIHelper`.

## What does STMUIHelper do?

A launchd agent runs this small AppKit app bundle from inside the framework as the logged-in user and registers the Mach service com.apple.STMUIHelper, through which other processes can reach it. It runs in the App Sandbox, with an exception for looking up specific Mach services, and its exact task is not known, as no public description was found.

**Starts.** On demand.

**Connected with.** Probably System Settings \> General \> Storage.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.STMUIHelper`.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.STMUIHelper` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.StorageManagementUIHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about STMUIHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=STMUIHelper%3A%20&process=STMUIHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22STMUIHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
