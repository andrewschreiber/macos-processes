---
name: "XProtectUpdateService"
summary: "Updates the malware rules of XProtect, macOS's built-in malware protection, from iCloud or from a copy that Software Update installed."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/XprotectFramework.framework/Versions/A/XPCServices/XProtectUpdateService.xpc/Contents/MacOS/XProtectUpdateService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# XProtectUpdateService

Updates the malware rules of XProtect, macOS's built-in malware protection, from iCloud or from a copy that Software Update installed.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | XProtect malware protection, The xprotect command in Terminal, Automatic security data updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about XProtectUpdateService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtectUpdateService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtectUpdateService%3A%20&process=XProtectUpdateService) |

## What it does

Since macOS Sequoia, XProtect reads its rules from a bundle in /private/var/protected/xprotect. This service updates that copy. It asks Apple's iCloud servers for a newer version through CloudKit, and it can also copy in a newer bundle from the older location that Software Update maintains. The xprotect command-line tool is a front end to it.

**History.** macOS Sequoia introduced XProtect updates over iCloud, a new data location and the xprotect command. From macOS 15.2, a manual xprotect update could no longer install Software Update's copy.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.XProtectFramework.UpdateService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/XprotectFramework.framework/Versions/A/XPCServices/XProtectUpdateService.xpc/Contents/MacOS/XProtectUpdateService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The XProtect rules in /private/var/protected/xprotect would probably stay at an old version, so newer known malware could be missed. (inferred)
- The xprotect check and xprotect update commands would probably fail, because they use this service. ([inferred](https://eclecticlight.co/2026/08/20/how-xprotect-is-updated/))

## Why it gets busy

- The scheduled iCloud check, which runs at least once a day. ([reported](https://eclecticlight.co/2026/12/24/yule-log-xprotect-updates-and-macls/))
- Installing a new XProtect bundle from iCloud or the older location. ([reported](https://eclecticlight.co/2025/10/11/explainer-how-is-xprotects-data-updated/))
- Someone checks for or installs an update with the xprotect command. ([reported](https://eclecticlight.co/2026/08/20/how-xprotect-is-updated/))

**Normal or not?** Expect a short run about once a day. In one published log, an update took about one second and the next run was 24 hours later.

## What you can do

- Run "xprotect version" to see the installed version, then "sudo xprotect check" to see iCloud's version. **Risk:** Neither installs anything. The check can return an error when the fault is on the iCloud side. ([reported](https://eclecticlight.co/2026/11/04/why-your-mac-may-struggle-to-update-xprotect/))
- If iCloud's version is newer, run "sudo xprotect update" to install it. **Risk:** Cannot help if Apple has not released the new version in iCloud. ([reported](https://eclecticlight.co/2026/12/24/yule-log-xprotect-updates-and-macls/))
- If iCloud has no update, install the one offered by the softwareupdate command. The service should then update the new location within 24 hours. **Risk:** Works only if the old location has been updated first. ([reported](https://eclecticlight.co/2026/12/24/yule-log-xprotect-updates-and-macls/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 12, among them private user data (1), protected system storage (1), Network and iCloud (8). They show what it may do, not what it does.
- **Network:** Connects to Apple's iCloud servers through CloudKit to find and download updates. The Mac does not need to be signed in to an Apple Account.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.xprotect`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemLaunchDaemonAccess`, `com.apple.private.cloudkit.systemService`

**Other:** `com.apple.application-identifier`, `com.apple.symptom_diagnostics.report`

</details>

## Files

- `/private/var/protected/xprotect/XProtect.bundle`: The primary XProtect data since macOS Sequoia, updated by this service. ([source](https://eclecticlight.co/2026/12/24/yule-log-xprotect-updates-and-macls/))
- `/Library/Apple/System/Library/CoreServices/XProtect.bundle`: The older location, updated by Software Update. The service can copy a newer version from here. ([source](https://eclecticlight.co/2025/10/11/explainer-how-is-xprotects-data-updated/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Yule log: XProtect updates and MACLs](https://eclecticlight.co/2026/12/24/yule-log-xprotect-updates-and-macls/) (The Eclectic Light Company, 2026-12-24): Follows one complete run through the log, from iCloud check to finished update.
2. [Why your Mac may struggle to update XProtect](https://eclecticlight.co/2026/11/04/why-your-mac-may-struggle-to-update-xprotect/) (The Eclectic Light Company, 2026-11-04): Shows the iCloud errors that blocked updates on Sequoia 15.8, and the macOS versions affected.
3. [How XProtect is updated](https://eclecticlight.co/2026/08/20/how-xprotect-is-updated/) (The Eclectic Light Company, 2026-08-20): Compares the Software Update and iCloud routes and explains the xprotect command's options.
4. [Explainer: How is XProtect's data updated?](https://eclecticlight.co/2025/10/11/explainer-how-is-xprotects-data-updated/) (The Eclectic Light Company, 2025-10-11): Explains how updating changed from Sequoia to Tahoe.
5. [XProtect has changed again in macOS Sequoia 15.2](https://eclecticlight.co/2024/12/19/xprotect-has-changed-again-in-macos-sequoia-15-2/) (The Eclectic Light Company, 2024-12-19): Records the macOS 15.2 changes, describing the iCloud service without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss XProtectUpdateService

Seen it use too much CPU, or know what is missing here? [Open an issue about XProtectUpdateService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtectUpdateService%3A%20&process=XProtectUpdateService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtectUpdateService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xprotectupdateservice.md)
