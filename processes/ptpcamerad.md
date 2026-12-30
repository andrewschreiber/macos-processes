---
name: "ptpcamerad"
summary: "Handles communication between the Mac and cameras that use PTP (Picture Transfer Protocol), such as USB digital cameras."
summary_basis: documented
path: "/usr/libexec/ptpcamerad"
kind: agent
launchd_labels: ["com.apple.ptpcamerad"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ptpcamerad

Handles communication between the Mac and cameras that use PTP (Picture Transfer Protocol), such as USB digital cameras.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Image Capture, Photos import, USB cameras, Camera tethering |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ptpcamerad](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ptpcamerad%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ptpcamerad%3A%20&process=ptpcamerad) |

## What it does

This launchd agent runs as the logged-in user; Apple's man page says it has no configuration options and should not be run manually. Users report that its exclusive hold on the camera's USB interface can block tools that talk to the camera directly, such as gphoto2.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ptpcamerad"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ptpcamerad`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably PTP camera access and photo import in apps that rely on the macOS camera service, such as Image Capture and Photos. (inferred)

## Why it gets busy

**Normal or not?** Reports describe it starting when a PTP camera is plugged in and returning soon after it is killed. An ioreg entry naming ptpcamerad as UsbExclusiveOwner means it holds that camera.

## What you can do

- If gphoto2 or a tethering app cannot claim the camera, quit other apps that may use it, such as Photos, Preview or the camera maker's software. Then try again. **Risk:** Stops imports or transfers in those apps. The poster says a Mac restart may still be needed. ([reported](https://discuss.pixls.us/t/how-to-tethering-on-macos-15-x/49673))
- On macOS 26, if the camera stays claimed, run killall -9 ptpcamerad, then retry the other tool. A plain killall reportedly had no effect. **Risk:** Forced kill, reported by one user with a Canon EOS R8 on macOS 26.6.2. launchd restarts the process on demand. ([reported](https://github.com/DigitalN/Open-Shutter-Count/issues/34))
- With several camera brands, connect the Nikon or Sony camera before the Canon, so the other software claims it first. **Risk:** One developer's finding. If a camera is disconnected later, ptpcamerad may take it on reconnect. ([reported](https://eclipseclick.com/blog/macos-multi-camera-usb-challenges/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 5, among them private user data (3), security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ptpcamerad`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.override-prompt-policy`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Other:** `platform-application`

</details>

## launchd jobs

- `com.apple.ptpcamerad` (agent): `/System/Library/LaunchAgents/com.apple.ptpcamerad.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS 26: ptpcamerad ignores SIGTERM, so the camera is never released (needs SIGKILL)](https://github.com/DigitalN/Open-Shutter-Count/issues/34) (GitHub, 2026-11-07): Reproduction with ioreg output on macOS 26.6.2, and the app maintainer's change.
2. [ptp2: fall back to a USB device reset when the class reset is refused](https://github.com/gphoto/libgphoto2/pull/1306) (GitHub, 2026-08-28): Shows how killing the process mid-transfer can leave a camera stuck, with a merged libgphoto2 fix.
3. [macOS Multi-Camera USB Challenges](https://eclipseclick.com/blog/macos-multi-camera-usb-challenges/) (eclipseClick Blog, 2026-03-31): A developer lists what failed and worked with Canon and Nikon cameras on one Mac.
4. [Sudo Required To Successfully Run gphoto2 Command on Canon 5DS R from MacOS 14.1 and Newer via USB](https://github.com/gphoto/libgphoto2/issues/1064) (GitHub, 2024-11-23): Long-running libgphoto2 issue with mixed results for sudo and repeated killing.
5. [Sony CrSDK on macOS Apple Silicon](https://eclipseclick.com/blog/sony-crsdk-macos-apple-silicon/) (eclipseClick Blog, 2026-04-28): Explains launchctl disable and bootout behavior for this agent on macOS 15.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss ptpcamerad

Seen it use too much CPU, or know what is missing here? [Open an issue about ptpcamerad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ptpcamerad%3A%20&process=ptpcamerad) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ptpcamerad%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ptpcamerad.md)
