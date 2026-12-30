---
name: "IOUIAgent"
summary: "Shows system dialogs for hardware I/O events, such as the request to let a new USB or Thunderbolt accessory connect to a Mac laptop."
summary_basis: reported
path: "/System/Library/CoreServices/IOUIAgent.app/Contents/MacOS/IOUIAgent"
kind: agent
launchd_labels: ["com.apple.IOUIAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IOUIAgent

Shows system dialogs for hardware I/O events, such as the request to let a new USB or Thunderbolt accessory connect to a Mac laptop.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Allow accessories to connect (Privacy & Security), USB and Thunderbolt accessory approval on Apple silicon laptops |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about IOUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOUIAgent%3A%20&process=IOUIAgent) |

## What it does

Apple's man page calls it the I/O User Interface Launch Agent, which runs in the logged-in user's session, and does not list the other events it handles. In a log published by The Eclectic Light Company, IOUIAgent receives the user's answer to the accessory dialog, then IOAccessoryManager sets the port's authorization status.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.IOUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/IOUIAgent.app/Contents/MacOS/IOUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the accessory approval dialog would not appear or its answer would not be recorded, so new accessories could stay unapproved on Apple silicon laptops. (inferred)

**Supported way to turn it off.** On Apple silicon laptops: System Settings \> Privacy & Security \> Accessories \> Allow accessories to connect \> Always allow. This stops approval requests and lowers protection, but does not turn off IOUIAgent.

## Why it gets busy

- The user answers the approval dialog for a new accessory on an Apple silicon laptop. This is a known time of activity, not a report of high load. ([reported](https://eclecticlight.co/2025/03/13/usb-ports-on-apple-silicon-macs-accessory-security-and-liquid-detection/))

**Normal or not?** On an Apple silicon laptop, a log entry from IOUIAgent about receiving a notification response is expected after someone answers the accessory approval dialog.

## What you can do

- If requests appear too often, check the menu in System Settings \> Privacy & Security \> Accessories. "Always ask" requests approval every time; "Ask for new accessories" is the default. **Risk:** "Automatically allow when unlocked" and "Always allow" skip approval, so an untrusted device can connect more easily. ([documented](https://support.apple.com/102282))
- If an accessory is not recognized after you clicked Don't Allow, reconnect it and the Mac asks again. **Risk:** Approve only devices you trust. ([documented](https://support.apple.com/102282))

## What it can reach

- **Entitlements:** 10, among them credentials and keys (2), kernel and hardware (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.applecredentialmanager.allow`, `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`

**Kernel and hardware:** `com.apple.iokit.IOPort.TRM.user-access`, `com.apple.iokit.IOPort.user-access`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Other:** `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.security.app-sandbox`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Management profile keys

- `allowUSBRestrictedMode`: Lets device management always allow accessories on Apple silicon laptops. It controls accessory approval, not IOUIAgent itself. ([source](https://support.apple.com/guide/deployment/depf8a4cb051))

## launchd jobs

- `com.apple.IOUIAgent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.IOUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [USB ports on Apple Silicon Macs: Accessory Security and liquid detection](https://eclecticlight.co/2025/03/13/usb-ports-on-apple-silicon-macs-accessory-security-and-liquid-detection/) (The Eclectic Light Company, 2025-03-13): Walks through an accessory approval log, including the IOUIAgent entry, and explains the separate liquid detection check.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss IOUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about IOUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOUIAgent%3A%20&process=IOUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/iouiagent.md)
