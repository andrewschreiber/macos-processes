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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/updatesettingstool)

## Is UpdateSettingsTool a virus?

The genuine UpdateSettingsTool is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.admin.updatesettings"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SystemAdministration.framework/Resources/UpdateSettingsTool`.

## What does UpdateSettingsTool do?

The launchd job com.apple.UpdateSettings starts it as root when the job loads and offers no Mach services, so apps do not call it through a launchd service name. Its entitlements cover writing admin configuration, managing privacy permissions (TCC), authorizing apps for location, Find My device service access, and its own storage class protected by System Integrity Protection, though no source found says what it stores there.

**Starts.** At startup.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 9, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager`

**Protected system storage**

- `com.apple.rootless.storage.UpdateSettings`

**Network and iCloud**

- `com.apple.icloud.findmydeviced.access`

**Other**

- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.softwareupdated.OSUpdate`
- `com.apple.private.systempreferences`
- `com.apple.tzlink.allow`

</details>

## launchd jobs

- `com.apple.UpdateSettings` (daemon): `/System/Library/LaunchDaemons/com.apple.UpdateSettings.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about UpdateSettingsTool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UpdateSettingsTool%3A%20&process=UpdateSettingsTool) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UpdateSettingsTool%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
