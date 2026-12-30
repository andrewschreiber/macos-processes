---
name: "StorageManagementService"
summary: "Backs the Storage section of System Settings, which shows what uses space on the Mac and offers ways to free it."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/StorageManagement.framework/PlugIns/StorageManagementService"
kind: agent
launchd_labels: ["com.apple.StorageManagement.Service"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# StorageManagementService

Backs the Storage section of System Settings, which shows what uses space on the Mac and offers ways to free it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | System Settings \> General \> Storage, Storage bar chart and file categories, Storage recommendations, such as Optimize Storage and Empty Trash automatically |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about StorageManagementService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StorageManagementService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StorageManagementService%3A%20&process=StorageManagementService) |

## What it does

launchd runs this daemon as an agent for the logged-in user, not as root; Apple's man page lists no configuration options and says users should not run it manually. It links Apple's CacheDelete, DiskManagement and DiskArbitration frameworks, which fits work on disk space and volumes.

**History.** The man page, dated May 9, 2022, still says System Preferences.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.StorageManagement.Service"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StorageManagement.framework/PlugIns/StorageManagementService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Storage section would probably fail to show or update its figures and recommendations. (inferred)

## Why it gets busy

- Probably when the Storage section is open and macOS works out the space used by each category. (inferred)
- One user of a 2019 MacBook Air on macOS 13.5 reported repeated high CPU load from this process and TrashStorageExtension; we found no confirmed cause. ([reported](https://web.archive.org/web/20261118130054/https://discussions.apple.com/thread/255066783), not rechecked)

## What you can do

- Close the Storage section or quit System Settings, then wait a few minutes. OS X Daily gives this step for the related ApplicationsStorageExtension; that it helps here is our inference. **Risk:** No data at risk; storage figures may have to be recalculated. Some OS X Daily readers saw the related process run with the window closed. ([inferred](https://osxdaily.com/2022/11/05/applicationsstorageextension-high-cpu-memory-usage-mac/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, calendars, photos, sending keyboard and mouse events, reminders, all files (Full Disk Access).
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.StorageManagement.Service`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.developer.extension-host.systeminfoapp`, `com.apple.private.iaaccounts`, `com.apple.security.scripting-targets`

</details>

## launchd jobs

- `com.apple.StorageManagement.Service` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.StorageManagement.Service.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss StorageManagementService

Seen it use too much CPU, or know what is missing here? [Open an issue about StorageManagementService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StorageManagementService%3A%20&process=StorageManagementService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StorageManagementService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storagemanagementservice.md)
