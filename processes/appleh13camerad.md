---
name: "appleh13camerad"
summary: "Runs the built-in camera on Apple silicon Macs: powers it on and off, processes the image, and passes video to apps."
summary_basis: reported
path: "/usr/sbin/appleh13camerad"
kind: daemon
launchd_labels: ["com.apple.appleh13camerad"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appleh13camerad

Runs the built-in camera on Apple silicon Macs: powers it on and off, processes the image, and passes video to apps.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_cmiodalassistants

[Web page with charts](https://usesour.com/docs/macos/appleh13camerad)

## Why it gets busy

- An app has the built-in camera open, so the daemon processes the video, including with a noise reduction model on the Neural Engine. ([gist.github.com](https://gist.github.com/breitburg/9e88c6bd500902dfda6662b1dc658a59), reported)

**Normal or not?** An M2 MacBook Air log shows launchd start the daemon, then the camera power on and off within seconds, which can be ordinary camera setup.

## What you can do

- If no camera is found, quit camera apps, run sudo killall appleh13camerad in Terminal, then reopen the camera app. The page also lists the command for VDCAssistant and AppleCameraAssistant. **Risk:** Calls or recordings using the built-in camera lose video. Third-party tip, not Apple guidance; may not help. ([howtoisolve.com](https://www.howtoisolve.com/fix-camera-not-working-on-macbook-pro-air/), reported)
- If the picture turns soft about 3 seconds after the camera opens, one developer turned off three com.apple.coremedia preferences for the \_cmiodalassistants user. The linked page has the commands and undo steps. **Risk:** Not supported by Apple. Changes the picture in every app using the built-in camera and adds visible noise in low light. Tested by one person on macOS 27.0.1 with an M1 Pro. ([gist.github.com](https://gist.github.com/breitburg/9e88c6bd500902dfda6662b1dc658a59), reported)

## Is appleh13camerad a virus?

The genuine appleh13camerad is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleh13camerad"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/appleh13camerad`.

## Can I disable appleh13camerad?

- Apps would probably get no video from the built-in camera, because this daemon powers it on and registers it. ([gist.github.com](https://gist.github.com/iaguis/c29a38146cba6add71ca0024ddc40170), inferred)

## What does appleh13camerad do?

A developer who examined the daemon says it owns the camera's image signal processor (ISP) and runs a software image stage. It is a launchd daemon that runs as the \_cmiodalassistants user, not as root.

**Starts.** On demand.

**Connected with.** Built-in FaceTime HD camera, Video calls and other apps that use the built-in camera.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 13, among them private user data (1), credentials and keys (1), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.appleh13camerad`.

<details><summary>All 13 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys**

- `com.apple.keystore.sik.access`

**Kernel and hardware**

- `com.apple.camera.iokit-user-access`
- `com.apple.pearl.iokit-user-access`
- `com.apple.photondetector.iokit-user-access`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.aned.private.allow`
- `com.apple.coreaudio.register-internal-aus`
- `com.apple.driver.VADResource.user-access`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `com.apple.private.cmio.extension.configuration`
- `com.apple.symptom_diagnostics.report`
- `com.apple.systemstatus.publisher.domains`

</details>

## Management profile keys

- `allowCamera (com.apple.applicationaccess)`: When false, turns off use of the camera. macOS 10.11 and later. Apple's entry does not describe the effect on this daemon. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.appleh13camerad` (daemon): `/System/Library/LaunchDaemons/com.apple.appleh13camerad.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Disabling FaceTime HD camera post-processing on macOS](https://gist.github.com/breitburg/9e88c6bd500902dfda6662b1dc658a59) (GitHub Gist, 2026-10-19): Explains why the picture softens, with commands, measurements and undo steps.
2. [apple-m2-air-camera.log](https://gist.github.com/iaguis/c29a38146cba6add71ca0024ddc40170) (GitHub Gist, 2023-08-30): Long raw log of the daemon starting, powering the camera and registering it. Useful to compare with your own log.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about appleh13camerad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleh13camerad%3A%20&process=appleh13camerad) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleh13camerad%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
