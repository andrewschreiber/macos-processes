---
name: "UpdateSettingsTool"
summary: "Probably checks and writes protected system settings, and may carry them forward after a macOS update. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SystemAdministration.framework/Resources/UpdateSettingsTool"
kind: daemon
launchd_labels: ["com.apple.UpdateSettings"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UpdateSettingsTool

Probably checks and writes protected system settings, and may carry them forward after a macOS update. Apple does not document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about UpdateSettingsTool](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UpdateSettingsTool%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UpdateSettingsTool%3A%20&process=UpdateSettingsTool) |

## What it does

The launchd job com.apple.UpdateSettings starts it as root when the job loads and offers no Mach services, so apps do not call it through a launchd service name. Its entitlements cover writing admin configuration, managing privacy permissions (TCC), authorizing apps for location, Find My device service access, and its own storage class protected by System Integrity Protection, though no source found says what it stores there.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.admin.updatesettings"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SystemAdministration.framework/Resources/UpdateSettingsTool`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 9, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager`

**Protected system storage:** `com.apple.rootless.storage.UpdateSettings`

**Network and iCloud:** `com.apple.icloud.findmydeviced.access`

**Other:** `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.private.admin.writeconfig`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.private.systempreferences`, `com.apple.tzlink.allow`

</details>

## launchd jobs

- `com.apple.UpdateSettings` (daemon): `/System/Library/LaunchDaemons/com.apple.UpdateSettings.plist`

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

## Discuss UpdateSettingsTool

Seen it use too much CPU, or know what is missing here? [Open an issue about UpdateSettingsTool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UpdateSettingsTool%3A%20&process=UpdateSettingsTool) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UpdateSettingsTool%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/updatesettingstool.md)
