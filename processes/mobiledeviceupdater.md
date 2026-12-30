---
name: "MobileDeviceUpdater"
summary: "Prompts for and installs the support software a Mac needs to connect to an iPhone or iPad with newer software."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/MobileDevice.framework/Resources/MobileDeviceUpdater.app/Contents/MacOS/MobileDeviceUpdater"
kind: agent
launchd_labels: ["com.apple.mobiledeviceupdater"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MobileDeviceUpdater

Prompts for and installs the support software a Mac needs to connect to an iPhone or iPad with newer software.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iPhone and iPad connections to a Mac, Finder device sync, update and restore, Software Update (Device Support Update), macOS virtual machine installs |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14, 15, 26 at `/Library/Apple/System/Library/PrivateFrameworks/MobileDevice.framework/Versions/A/Resources/MobileDeviceUpdater.app/Contents/MacOS/MobileDeviceUpdater` |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about MobileDeviceUpdater](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileDeviceUpdater%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileDeviceUpdater%3A%20&process=MobileDeviceUpdater) |

## What it does

It is an app inside Apple's private MobileDevice framework, not a launchd job, so it is not expected to run all the time. TidBITS reports that the prompt usually appears after a device gets an OS newer than the Mac recognizes. The same package is also offered in Software Update under the name Device Support Update. Installing it does not require a reboot.

**History.** In fall 2021 Apple began to offer the same update through Software Update as Device Support Update. Before that, users got it through the MobileDeviceUpdater prompt when they connected a device.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileDeviceUpdater"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileDevice.framework/Resources/MobileDeviceUpdater.app/Contents/MacOS/MobileDeviceUpdater`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Without the update, the Mac may not connect to a device that has newer software. ([documented](https://support.apple.com/102671))
- Installing a newer macOS guest can fail on a host without matching device support. ([reported](https://github.com/utmapp/UTM/issues/6418))

## Why it gets busy

- A device with software newer than the Mac recognizes is connected, and the update is downloaded and installed. ([reported](https://tidbits.com/?p=54460))
- A virtual machine app needs newer device support to install a newer macOS guest. A UTM user saw the updater fail here. ([reported](https://github.com/utmapp/UTM/issues/6418))

**Normal or not?** A TidBITS writer saw successful downloads take several minutes. Failed ones ended quickly with "Installation Failed", with the progress bar barely filled and no time estimate.

## What you can do

- Click Install in the alert. If it comes back or the install fails, install the latest macOS updates. **Risk:** Takes time and needs a restart. Back up first. ([documented](https://support.apple.com/102671))
- Install Device Support Update from System Settings \> General \> Software Update. TidBITS found that it is the same update as the one in the prompt. **Risk:** Low. Reportedly needs no reboot. Not listed once installed through the prompt. ([reported](https://tidbits.com/?p=54460))
- For "Installation Failed", turn off active services in System Settings \> General \> Sharing, including Content Caching, Media Sharing and AirPlay Receiver. Reconnect the device, click Install, then turn them back on. **Risk:** Those services stop meanwhile. The cause is unproven, and the author could not promise that it works for others. ([reported](https://tidbits.com/2023/01/04/a-fix-for-mobiledeviceupdaters-installation-failed/))
- If a macOS guest install stops with "A software update is required to install macOS", update and open Xcode on the host, or install Apple's Device Support package for that macOS version. **Risk:** Xcode is a large download. The package changes the host's device support, and the user who posted the fix had not tried reverting. ([reported](https://github.com/utmapp/UTM/issues/6418))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.DeviceSupportUpdater`.
- **Network:** It downloads the device support update. The exact hosts are not known yet. TidBITS readers suspect that a Mac with Content Caching on can serve a bad cached copy, but this was not proven.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.AuthorizationServices`

</details>

## launchd jobs

- `com.apple.mobiledeviceupdater` (agent): `/Library/Apple/System/Library/LaunchAgents/com.apple.mobiledeviceupdater.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [If your Mac says that a software update is required to connect to iPhone or iPad](https://support.apple.com/102671) (Apple Support, 2026-05-12): Apple's explanation of the alert and what to do if the install fails.
2. [Unable to Install macOS 15.0 Sequioa Developer Preview 1 - Error "A software update is required to install macOS"](https://github.com/utmapp/UTM/issues/6418) (GitHub (utmapp/UTM), 2024-06-11): Workarounds for failed macOS guest installs, confirmed by several users on macOS 13 to 15 hosts.
3. [A Fix for MobileDeviceUpdater's "Installation Failed"](https://tidbits.com/2023/01/04/a-fix-for-mobiledeviceupdaters-installation-failed/) (TidBITS, 2023-01-04): Full steps and test notes for Installation Failed, seen on macOS 12.
4. [A Fix for MobileDeviceUpdater's "Installation Failed"](https://talk.tidbits.com/t/a-fix-for-mobiledeviceupdater-s-installation-failed/20933) (TidBITS Talk, 2023-01-04): Reader debate on whether Content Caching causes the failures.
5. [Device Software Updates Now Appear in Software Update Too](https://tidbits.com/?p=54460) (TidBITS, 2021-10-20): Shows that Device Support Update and the prompt install the same thing.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss MobileDeviceUpdater

Seen it use too much CPU, or know what is missing here? [Open an issue about MobileDeviceUpdater](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileDeviceUpdater%3A%20&process=MobileDeviceUpdater) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileDeviceUpdater%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mobiledeviceupdater.md)
