---
name: "hidd"
summary: "Apple's helper for the HID (human interface device) libraries, run in Apple's published macOS job for keyboard, mouse and other input preferences."
summary_basis: documented
path: "/usr/libexec/hidd"
kind: daemon
launchd_labels: ["com.apple.hidd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# hidd

Apple's helper for the HID (human interface device) libraries, run in Apple's published macOS job for keyboard, mouse and other input preferences.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_hidd

[Web page with charts](https://usesour.com/docs/macos/hidd)

## Why it gets busy

- Third-party input drivers or key remapping software, the likely cause of continued high use according to How-To Geek. ([howtogeek.com](https://www.howtogeek.com/310378/what-is-hidd-and-why-is-it-running-on-my-mac), reported)
- Connecting a new USB input device, which one article says can cause a short rise in use. ([sir-apfelot.de](https://www.sir-apfelot.de/was-ist-hidd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-53807/), reported)

**Normal or not?** One article calls hidd inconspicuous, with at most a short rise when a new USB input device is connected, and treats lasting high load as a problem.

## What you can do

- If high use continues, uninstall recently added third-party input drivers or key remapping software. **Risk:** Custom key bindings and device features may stop working. ([howtogeek.com](https://www.howtogeek.com/310378/what-is-hidd-and-why-is-it-running-on-my-mac), reported)
- Force quit hidd in Activity Monitor; macOS restarts it shortly after. **Risk:** Mouse and keyboard briefly unusable, How-To Geek warns; load can return if other software causes it. ([howtogeek.com](https://www.howtogeek.com/310378/what-is-hidd-and-why-is-it-running-on-my-mac), reported)

## Is hidd a virus?

The genuine hidd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.hidd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/hidd`.

## Can I disable hidd?

- Mouse and keyboard are briefly unusable while hidd restarts, per a 2017 article. ([howtogeek.com](https://www.howtogeek.com/310378/what-is-hidd-and-why-is-it-running-on-my-mac), reported)
- Processes using its HIDPreferencesHelper XPC listener would probably fail to read or change input preferences through it. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/IOHIDFamily/main/hidd/hidd.mm), inferred)

## What does hidd do?

It does HID work better done outside the kernel, per Apple's man page, and can host the HID event system, but only when started with the eventSystem argument, which the published DarwinOS job passes and the macOS job does not. Many articles say hidd handles every key press and mouse move, which that source does not show for the macOS job.

**Starts.** On demand.

**Connected with.** Keyboard, Mouse, Trackpad.

**History.** The man page has a 2008 Apple copyright; no source found says which macOS version first included hidd.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, sending keyboard and mouse events.
- **Entitlements:** 17, among them private user data (1), credentials and keys (1), kernel and hardware (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.hidpreferenceshelper`.

<details><summary>All 17 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `com.apple.keystore.sik.access`

**Kernel and hardware**

- `com.apple.aop.hid-device.user-client`
- `com.apple.hid.manager.user-access-device`
- `com.apple.hid.manager.user-access-keyboard`
- `com.apple.hid.manager.user-access-privileged`
- `com.apple.hid.multitouch.user-access`
- `com.apple.hid.system.user-access-service`
- `com.apple.private.kernel.work-interval`
- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.bluetooth.nsxpc`
- `com.apple.bluetooth.system`
- `com.apple.hidpreferences.privileged`
- `com.apple.iohideventsystem.server`
- `com.apple.private.bmk.allow`
- `com.apple.private.vfs.allow-low-space-writes`

</details>

## launchd jobs

- `com.apple.hidd` (daemon): `/System/Library/LaunchDaemons/com.apple.hidd.plist`

## Security history

- [CVE-2024-27799](https://support.apple.com/en-us/120903), fixed in macOS Sonoma 14.5: An unprivileged app may be able to log keystrokes in other apps including those using secure input mode. The entry does not name hidd, whose source is part of IOHIDFamily. Apple names the component IOHIDFamily, not this process.

## Discussion elsewhere

1. [hidd.mm, IOHIDFamily source code](https://raw.githubusercontent.com/apple-oss-distributions/IOHIDFamily/main/hidd/hidd.mm) (Apple open source on GitHub): Apple's code shows what hidd starts, when it exits, and what it logs.
2. [com.apple.hidd.plist, launchd job](https://raw.githubusercontent.com/apple-oss-distributions/IOHIDFamily/main/hidd/com.apple.hidd.plist) (Apple open source on GitHub): Shows the published launchd job: user, Mach service, arguments and memory pressure exit.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about hidd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=hidd%3A%20&process=hidd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22hidd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
