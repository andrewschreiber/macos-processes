---
name: "appleh16camerad"
summary: "Probably runs the built-in camera on some newer Apple silicon Macs; Linux developers found M4 and M5 MacBook Air tuning data inside."
summary_basis: inferred
path: "/usr/sbin/appleh16camerad"
kind: daemon
launchd_labels: ["com.apple.appleh16camerad"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appleh16camerad

Probably runs the built-in camera on some newer Apple silicon Macs; Linux developers found M4 and M5 MacBook Air tuning data inside.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_cmiodalassistants |
| Starts | On demand |
| Connected with | Built-in camera, FaceTime, Photo Booth, Camera access in Privacy & Security |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about appleh16camerad](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleh16camerad%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleh16camerad%3A%20&process=appleh16camerad) |

## What it does

This launchd daemon runs as \_cmiodalassistants, not root, links CoreMediaIO and CMCaptureCore, and has entitlements for camera hardware access, loading image signal processor setfiles (sensor tuning data), and publishing system status. Linux developers report that it carries front camera tuning files that the related daemon appleh13camerad lacks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleh16camerad"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/appleh16camerad`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the built-in camera in every app, on Macs whose camera this daemon serves. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> Content & Privacy \> App Restrictions \> Camera restricts camera use. No source says that it stops the daemon.

## Why it gets busy

- Probably when an app uses a built-in camera that this daemon serves. (inferred)

## What you can do

- If apps do not show the built-in camera, check that Camera is selected in System Settings \> Screen Time \> Content & Privacy \> App Restrictions. **Risk:** Lifts a limit that a parent or administrator may have set on purpose. ([documented](https://support.apple.com/en-us/102437))
- If only one app has no picture, turn it on in System Settings \> Privacy & Security \> Camera. You may need to reopen the app. **Risk:** The app keeps camera access until you turn it off. ([documented](https://support.apple.com/en-us/102437))

## What it can reach

- **Entitlements:** 17, among them private user data (1), credentials and keys (1), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.appleh16camerad`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.camera.iokit-user-access`, `com.apple.pearl.iokit-user-access`, `com.apple.photondetector.iokit-user-access`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.aned.private.allow`, `com.apple.coreaudio.register-internal-aus`, `com.apple.driver.VADResource.user-access`, `com.apple.private.CoreRepairCore.repairInfo`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.camera.isp-setfile-load`, `com.apple.private.cmio.extension.configuration`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.symptom_diagnostics.report`, `com.apple.systemstatus.publisher.domains`, `com.apple.tailspin.dump-output`

</details>

## Management profile keys

- `allowCamera (com.apple.applicationaccess)`: False disables the camera. Apple does not name this daemon for the key. ([source](https://developer.apple.com/documentation/devicemanagement/restrictions))

## launchd jobs

- `com.apple.appleh16camerad` (daemon): `/System/Library/LaunchDaemons/com.apple.appleh16camerad.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [J713: enable the camera (T8132 ISP)](https://github.com/aurora-silicon/linux/pull/531) (GitHub, 2026-10-28): Locates the M4 MacBook Air sensor tuning in the daemon and compares it with appleh13camerad.
2. [J715 (M4 Air 15"): IMX958 camera setfile never extracted; all\_firmware.tar.gz has only appleh13camerad](https://github.com/omacom/omarchy-mac-installer/issues/321) (GitHub, 2026-12-18): Shows a Linux installer missing camera tuning on a 15-inch M4 Air because it did not collect this daemon.
3. [M4 Air: collect the M4 camera tuning](https://github.com/omacom/omarchy-mac-installer/pull/251) (GitHub, 2026-11-26): Lists the M4 chips and camera sensors that depend on this daemon's tuning data.
4. [media: apple: isp: J815: load the J815 module tuning (IMX958 2226\_02)](https://github.com/aurora-silicon/linux/pull/2194) (GitHub, 2026-11-18): Measures how M5 MacBook Air tunings from the macOS camera daemon change corner brightness.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss appleh16camerad

Seen it use too much CPU, or know what is missing here? [Open an issue about appleh16camerad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleh16camerad%3A%20&process=appleh16camerad) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleh16camerad%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleh16camerad.md)
