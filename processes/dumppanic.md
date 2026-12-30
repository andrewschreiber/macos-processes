---
name: "DumpPanic"
summary: "Checks at every startup for a kernel panic and, if there was one, writes a panic report from the saved data."
summary_basis: documented
path: "/usr/libexec/DumpPanic"
kind: daemon
launchd_labels: ["com.apple.DumpPanic.Accessory","com.apple.DumpPanic"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DumpPanic

Checks at every startup for a kernel panic and, if there was one, writes a panic report from the saved data.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/dumppanic)

## Why it gets busy

- Startup: it looks for evidence of a kernel panic. ([unix.com](https://www.unix.com/man_page/mojave/8/dumppanic), documented)
- A virtual machine that emulates Apple storage without the panic log namespace: it waited 120 seconds, ended itself and restarted, repeatedly. ([github.com](https://github.com/VMLabDev/vmlab/pull/2696), reported)

**Normal or not?** It is normal to see it at every startup, even without a panic. It should then exit cleanly. Repeated starts and new crash reports for DumpPanic itself were a fault in one virtual machine project, caused by missing emulated storage.

## What you can do

- To learn if a restart was a panic, browse log entries from the subsystem com.apple.DumpPanic for the first minute or so after startup. **Risk:** None to the system; it only reads the log. An entry can show that a panic log was made even if you cannot find the file. ([eclecticlight.co](https://eclecticlight.co/2025/04/17/why-did-my-mac-restart-or-shut-itself-down-and-wheres-the-cause-code/), reported)
- Copy the panic report text as soon as it appears after login, before sending it to Apple. **Risk:** None, but a dismissed alert cannot be brought back. ([eclecticlight.co](https://eclecticlight.co/2025/04/15/save-and-read-the-panic-log/), reported)
- If you build a virtual machine that emulates Apple storage, provide the panic log namespace. **Risk:** Only for virtual machine developers. The project that did this had not tested it with a real panic. ([github.com](https://github.com/VMLabDev/vmlab/pull/2696), reported)

## Is DumpPanic a virus?

The genuine DumpPanic is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DumpPanic"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/DumpPanic`.

## Can I disable DumpPanic?

- Probably no panic report would be written after a kernel panic, so the main record of the cause could be lost. (inferred)

## What does DumpPanic do?

Apple's Mojave-era man page says Apple uses the anonymous reports to improve its products. On Apple silicon, one virtual machine project found that it waits for a separate panic log area in storage, and one user's log shows it reading about 3 MB and finding no panic data; in macOS 27.3 it runs as root, alongside a second launchd job named com.apple.DumpPanic.Accessory.

**Starts.** On demand, at startup, restarted under conditions.

**Connected with.** Kernel panic reports, The problem report shown after an unexpected restart.

**History.** It dates back at least to macOS Mojave, whose man page for it is dated March 2017. macOS 27.3 has none.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 27, among them protected system storage (3), credentials and keys (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.DumpPanic.Accessory.PanicReceived`.

<details><summary>All 27 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.DumpPanic`
- `com.apple.private.security.storage.spindump`
- `com.apple.rootless.volume.VM`

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.AppleNVMeNamespaceDevice.allow`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.frontboard.launchapplications`
- `com.apple.osanalytics.otatasking-service-access`
- `com.apple.private.ApplePMGRUserClient.access`
- `com.apple.private.ApplePMGRUserClient.get-bpr`
- `com.apple.private.AppleSoCMiscUserClient.access`
- `com.apple.private.AppleSoCMiscUserClient.get-bpr`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.coredump-encryption-key`
- `com.apple.private.diagnostic-intelligence`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.roots-installed-read-only`
- `com.apple.private.security.disk-device-access`
- `com.apple.private.security.file-unencrypt-access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.system-groups`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.remote-alert`

</details>

## Files

- `/var/db/com.apple.DumpPanic.panicLogPathBreadcrumb`: Breadcrumb file to look for when checking whether a panic log was written, according to The Eclectic Light Company. ([source](https://eclecticlight.co/2025/04/17/why-did-my-mac-restart-or-shut-itself-down-and-wheres-the-cause-code/))

## launchd jobs

- `com.apple.DumpPanic.Accessory` (daemon): `/System/Library/LaunchDaemons/com.apple.DumpPanic.Accessory.plist`
- `com.apple.DumpPanic` (daemon): `/System/Library/LaunchDaemons/com.apple.DumpPanic.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macos-m1: programs of the guest end again and again (mobileactivationd, DumpPanic, audioclocksyncd): find what our machine lacks, and fix it](https://github.com/VMLabDev/vmlab/pull/2696) (GitHub, 2026-12-24): Why DumpPanic restarted repeatedly in a macOS virtual machine, with before and after measurements.
2. [Why did my Mac restart or shut itself down, and where's the cause code?](https://eclecticlight.co/2025/04/17/why-did-my-mac-restart-or-shut-itself-down-and-wheres-the-cause-code/) (The Eclectic Light Company, 2025-04-17): How to tell a panic from another restart with DumpPanic log entries and its breadcrumb file.
3. [dumppanic(8) mojave man page](https://www.unix.com/man_page/mojave/8/dumppanic) (unix.com, 2017-03-06): Copy of Apple's man page, which macOS 27.3 lacks.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about DumpPanic](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DumpPanic%3A%20&process=DumpPanic) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DumpPanic%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
