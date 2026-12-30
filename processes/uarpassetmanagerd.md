---
name: "uarpassetmanagerd"
summary: "Probably manages the firmware files macOS downloads for Apple accessories such as AirPods, so companion update services can install them."
summary_basis: inferred
path: "/usr/libexec/uarpassetmanagerd"
kind: daemon
launchd_labels: ["com.apple.uarpassetmanagerd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# uarpassetmanagerd

Probably manages the firmware files macOS downloads for Apple accessories such as AirPods, so companion update services can install them.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_accessoryupdater |
| Starts | On demand |
| Connected with | AirPods firmware updates, Bluetooth accessories |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about uarpassetmanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uarpassetmanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uarpassetmanagerd%3A%20&process=uarpassetmanagerd) |

## What it does

It is a system daemon that runs as the \_accessoryupdater user, links Apple's MobileAsset framework, and has network client and CloudKit entitlements. Third-party tools group it with uarpd and accessoryupdaterd when tracing AirPods firmware updates, and Apple has no man page for it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.uarpassetmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/uarpassetmanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 to 2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.uarpassetmanagerd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Firmware updates for AirPods and other accessories using this system would probably not arrive through this Mac. (inferred)

## Why it gets busy

- A system-wide software update scan. A firmware tool's author found that the launchd job registers for com.apple.SoftwareUpdate.ScanTriggered. ([reported](https://github.com/mooons/airpods-fw))
- AirPods Pro 3 connected in December 2026: a malformed version number in Apple's update list makes the Mac download the same firmware repeatedly. ([reported](https://gist.github.com/pdfux/a957cb9f192935b462d71412ae35c384))

**Normal or not?** According to a workaround author, repeated \\"Asset DENIED due to firmware version\\" log lines point to the AirPods Pro 3 catalog problem, each meaning the Mac received another copy of the rejected update.

## What you can do

- If AirPods Pro 3 trigger the storage growth, forget them in Bluetooth settings until Apple corrects its catalog. This advice was published for iPhone; its effect on a Mac is less well documented. **Risk:** The AirPods will not work with that device until paired again. Reconnecting can restart the problem, and stored files may remain. ([reported](https://mjtsai.com/blog/2026/12/29/airpods-pro-3-consuming-gbs-of-system-data/))
- One user published a Mac configuration profile that points AirPods Pro 3 update checks to a dead address, tested by the author on macOS 27.4 beta 1. **Risk:** No AirPods Pro 3 firmware updates from the Mac while installed. Uses settings we did not find in Apple's documentation. Remove it in System Settings \> General \> Device Management. ([reported](https://gist.github.com/pdfux/a957cb9f192935b462d71412ae35c384))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 26, among them private user data (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.uarpassetmanager.settings`, `com.apple.uarpassetmanager.uarp`.
- **Network:** Probably Apple's asset servers. Apple publishes accessory firmware catalogs on mesu.apple.com, but no source we found shows this daemon's own connections.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.security.network.client`, `com.apple.security.ts.cloudkit-client`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.accessoryupdater.launchauhelper.entitled`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-register.global-name`, `com.apple.security.ts.system-info`, `com.apple.security.ts.tmpdir`, `com.apple.softwareupdatesso.tokenaccessallowed`, `com.apple.springboard.CFUserNotification`, `com.apple.uarpassetmanagerservice.uarp`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `/private/var/db/accessoryupdater/uarpd/assets`: Firmware copies used by the accessory update services, in a folder named after the related daemon uarpd. One user reported 29.0 GB here on an M4 MacBook Air with macOS 27.0.1. ([source](https://github.com/rodrigomcps/mac-tune))
- `/System/Library/LaunchDaemons/com.apple.uarpassetmanagerd.plist`: The launchd job. ([source](https://github.com/mooons/airpods-fw))

## launchd jobs

- `com.apple.uarpassetmanagerd` (daemon): `/System/Library/LaunchDaemons/com.apple.uarpassetmanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Workaround for the AirPods Pro 3 firmware update bug](https://gist.github.com/pdfux/a957cb9f192935b462d71412ae35c384) (GitHub Gist, 2026-12-30): Shows how to confirm the repeated updates in Mac logs and gives a reversible profile workaround.
2. [AirPods Pro 3 Consuming GBs of System Data](https://mjtsai.com/blog/2026/12/29/airpods-pro-3-consuming-gbs-of-system-data/) (Michael Tsai, 2026-12-29): Collects reports on the storage problem, its cause, and workarounds, with source links.
3. [AirPods Pro 3 storage bug](https://www.macrumors.com/2026/12/28/airpods-pro-3-storage-bug/) (MacRumors, 2026-12-28): Summarizes a developer's log analysis of the rejected firmware copies, for iPhone only.
4. [airpods-fw: macOS CLI to inspect AirPods firmware and request Apple's accessory-update scan](https://github.com/mooons/airpods-fw) (GitHub, 2026-09): Explains the scan trigger, firmware catalogs, and which daemons to watch in the logs.

## Not known yet

- A supported way to turn it off

## Discuss uarpassetmanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about uarpassetmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uarpassetmanagerd%3A%20&process=uarpassetmanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uarpassetmanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uarpassetmanagerd.md)
