---
name: "softwareupdated"
summary: "Apple's Software Update daemon; this copy, in the MobileSoftwareUpdate framework, probably prepares and installs system updates."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileSoftwareUpdate.framework/Support/softwareupdated"
kind: daemon
launchd_labels: ["com.apple.mobile.softwareupdated"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# softwareupdated

Apple's Software Update daemon; this copy, in the MobileSoftwareUpdate framework, probably prepares and installs system updates.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_softwareupdate |
| Starts | At startup |
| Connected with | System Settings \> General \> Software Update, Automatic Updates, macOS updates and upgrades, softwareupdate command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about softwareupdated](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22softwareupdated%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=softwareupdated%3A%20&process=softwareupdated) |

## What it does

The other softwareupdated is inside Software Update.app in CoreServices, and most articles and logs do not say which one they mean. This copy starts at load, runs as \_softwareupdate, offers the service com.apple.mobile.softwareupdated, and has entitlements for the Update volume, APFS space allocation, trust caches and system NVRAM.

**History.** The iOS and tvOS update daemon has the same name and framework Support folder, according to the \*OS Internals book site. No source found says when this copy came to macOS.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobile.softwareupdated"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileSoftwareUpdate.framework/Support/softwareupdated`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.9 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Update checks can fail. A user who blocked network access for both softwareupdated copies, mobileassetd and other update processes saw "Unable to check for updates" in Software Update. ([reported](https://lapcatsoftware.com/articles/2026/1/6.html))
- macOS updates would probably fail to prepare and install, so the Mac would miss security fixes. (inferred)

**Supported way to turn it off.** System Settings \> General \> Software Update \> Info button next to Automatic Updates. No source found says that these switches stop the daemon.

## Why it gets busy

- Verifying and preparing a downloaded macOS update, which took about 12 minutes for macOS 26.4 while the progress bar seemed frozen. ([reported](https://eclecticlight.co/2026/03/30/why-the-macos-26-4-update-appears-to-freeze/))
- Clean-up after an update. A macOS 26 update log shows softwareupdated, copy not specified, starting a few minutes after the reboot to finish the sequence. ([reported](https://eclecticlight.co/2026/03/18/how-macos-26-tahoe-updates-4-download-preparation-and-installation/))

**Normal or not?** High CPU from softwareupdated or related processes, with disk activity, is a sign that an update is still being prepared, as reported for macOS 26.4.

## What you can do

- If an update seems frozen during preparation, let it finish if Activity Monitor shows CPU and disk activity from softwareupdated or related processes. **Risk:** Waiting costs time. Restarting early will probably cancel the update and force a new download and preparation. ([reported](https://eclecticlight.co/2026/03/30/why-the-macos-26-4-update-appears-to-freeze/))
- If an update fails to install, run softwareupdate -ia --include-config-data in Terminal to see the errors. **Risk:** Not read-only: it installs all available updates. ([reported](https://eclecticlight.co/2024/09/19/what-to-do-when-your-mac-cant-update-2/))
- If updates are not found and your network uses a Content Caching server, check it and restart it if it is not working properly. **Risk:** Other devices lose the cache during the restart. ([reported](https://eclecticlight.co/2024/09/19/what-to-do-when-your-mac-cant-update-2/))

## What it can reach

- **Entitlements:** 22, among them protected system storage (1), security controls (1), kernel and hardware (2), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.softwareupdated`.
- **Network:** It has the network client entitlement. For macOS updates in general, Apple lists hosts such as gdmf.apple.com and mesu.apple.com (catalogs), gs.apple.com (updates) and updates.cdn-apple.com (downloads); no source found says which this copy contacts.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.volume.Update`

**Security controls:** `com.apple.private.amfi.can-load-trust-cache`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.private.CacheDelete`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.allow-NRDUpdated`, `com.apple.private.allow-nsurlsession-proxy`, `com.apple.private.apfs.allocate_contig`, `com.apple.private.apfs.get_preallocate_min_space`, `com.apple.private.applesepmanager.allow`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.domain-extension`, `com.apple.private.gpuwrangler`, `com.apple.private.pmap.load-trust-cache`, `com.apple.private.softwareupdated-helpers`, `com.apple.softwareupdatesso.tokenaccessallowed`, `seatbelt-profiles`

</details>

## Files

- `/System/Library/AssetsV2/com_apple_MobileAsset_MacSoftwareUpdate/`: Destination of macOS update downloads, per a macOS 26 update log. ([source](https://eclecticlight.co/2026/03/18/how-macos-26-tahoe-updates-4-download-preparation-and-installation/))
- `/System/Volumes/Update/`: Update volume, in use during preparation in a macOS 26 update log. ([source](https://eclecticlight.co/2026/03/18/how-macos-26-tahoe-updates-4-download-preparation-and-installation/))

## Management profile keys

- `AutomaticActions (com.apple.configuration.softwareupdate.settings)`: Download, InstallOSUpdates and InstallSecurityUpdates can each be Allowed, AlwaysOn or AlwaysOff. They do not control the daemon itself. ([source](https://support.apple.com/guide/deployment/dep0578d8b8a/web))
- `Deferrals (com.apple.configuration.softwareupdate.settings)`: MajorPeriodInDays, MinorPeriodInDays and SystemPeriodInDays delay showing upgrades, updates and non-OS updates by 1 to 90 days. ([source](https://support.apple.com/guide/deployment/dep0578d8b8a/web))
- `AllowStandardUserOSUpdates (com.apple.configuration.softwareupdate.settings)`: If false, only administrators can update or upgrade. The default is true. ([source](https://support.apple.com/guide/deployment/dep0578d8b8a/web))

## launchd jobs

- `com.apple.mobile.softwareupdated` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.softwareupdated.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Why the macOS 26.4 update appears to freeze](https://eclecticlight.co/2026/03/30/why-the-macos-26-4-update-appears-to-freeze/) (The Eclectic Light Company, 2026-03-30): Explains why the progress bar stalls during preparation and why to wait.
2. [How macOS 26 Tahoe updates: 4 Download, preparation and installation](https://eclecticlight.co/2026/03/18/how-macos-26-tahoe-updates-4-download-preparation-and-installation/) (The Eclectic Light Company, 2026-03-18): Log-based timeline of a full update, with the space needed and the role of UpdateBrainService.
3. [How macOS 26 Tahoe updates: 3 Catalogues and preparing to download](https://eclecticlight.co/2026/03/09/how-macos-26-tahoe-updates-3-catalogues-and-preparing-to-download/) (The Eclectic Light Company, 2026-03-09): Covers the update catalog, mobileassetd's role and the stages behind the progress bar.
4. [How macOS 26 Tahoe updates: 2 Finite state machines](https://eclecticlight.co/2026/03/04/how-macos-26-tahoe-updates-2-finite-state-machines/) (The Eclectic Light Company, 2026-03-04): Shows how to read softwareupdated's state machine entries in the unified log.
5. [My way to prevent the macOS Tahoe update with Little Snitch](https://lapcatsoftware.com/articles/2026/1/6.html) (lapcatsoftware.com, 2026-01): Names both softwareupdated copies among processes blocked in Little Snitch and shows the resulting error.

## Discuss softwareupdated

Seen it use too much CPU, or know what is missing here? [Open an issue about softwareupdated](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=softwareupdated%3A%20&process=softwareupdated) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22softwareupdated%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/softwareupdated-mobilesoftwareupdate.md)
