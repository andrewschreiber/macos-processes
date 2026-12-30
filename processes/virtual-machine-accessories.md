---
name: "Virtual Machine Accessories"
summary: "Probably shows the menu bar item where you choose whether a USB device goes to a virtual machine app or your Mac."
summary_basis: inferred
path: "/System/Library/Frameworks/AccessoryAccess.framework/Resources/Virtual Machine Accessories.app/Contents/MacOS/Virtual Machine Accessories"
kind: agent
launchd_labels: ["com.apple.accessoryaccess.uiagent"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Virtual Machine Accessories

Probably shows the menu bar item where you choose whether a USB device goes to a virtual machine app or your Mac.

macOS 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/virtual-machine-accessories)

## Why it gets busy

- A USB device matching an app's request is connected, and the menu appears. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2026/224/), documented)

**Normal or not?** The menu is expected when a virtual machine app has asked for USB devices and a matching one is connected. An attached USB drive is unmounted on the host and mounts again after release.

## What you can do

- If a USB drive vanished from the Mac after you attached it to a virtual machine, eject it there, then release it to the Mac in the accessory menu. **Risk:** The virtual machine loses the drive. Apple's demo safely ejects it in the guest first. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2026/224/), documented)
- If a device does not reach the virtual machine, choose that app's Use with row in the menu. Tools started from a shell can appear as the terminal app. **Risk:** macOS remembers one app per device, so the choice may persist until changed. ([github.com](https://github.com/openai/tart/pull/1419), reported)

## Is Virtual Machine Accessories a virus?

The genuine Virtual Machine Accessories is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessoryaccess.uiagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AccessoryAccess.framework/Resources/Virtual Machine Accessories.app/Contents/MacOS/Virtual Machine Accessories`.

## Can I disable Virtual Machine Accessories?

- Probably the menu for attaching or releasing USB devices would be missing. One developer reports that no API can assign a device, so a person must choose. ([github.com](https://github.com/openai/tart/pull/1419), inferred)

## What does Virtual Machine Accessories do?

It is an app inside Apple's AccessoryAccess framework, and launchd runs it as an agent for the logged-in user. Apple says the framework's menu extra appears when a matching USB device is connected and an app has registered interest in it. People can attach or release a device there at any time. The link between this process and that menu is inferred from its name, its user interface entitlement and its job name.

**Starts.** On demand.

**Connected with.** Virtual Machine Accessories item in the menu bar, USB passthrough to macOS and Linux virtual machines, Virtual machine apps that support Accessory Access, such as UTM.

**History.** Apple lists AccessoryAccess as available from macOS 27.0, whose release notes list two fixed issues: it did not work inside App Sandbox or within a macOS virtual machine.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All 7 entitlements</summary>

**Other**

- `com.apple.private.accessory-access.user-interface`
- `com.apple.private.storagekitd.statuschange`
- `com.apple.security.app-sandbox`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`

</details>

## launchd jobs

- `com.apple.accessoryaccess.uiagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.accessoryaccess.uiagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Expand the capabilities of your Virtualization app - WWDC26](https://developer.apple.com/videos/play/wwdc2026/224/) (Apple Developer, 2026): Apple demonstrates the menu with a USB drive and explains when it appears.
2. [Pass USB devices through to VMs on macOS 27 (Pull Request \#1419)](https://github.com/openai/tart/pull/1419) (GitHub, 2026-11-07): Tested on macOS 27.2. Covers menu rows, remembered assignments, signing requirements and untested cases.
3. [USB devices - MacVisor Docs](https://scaleninja.com/docs/macvisor/usb/) (MacVisor Docs, 2026-12-14): Steps for a stuck attach, including on Macs reached only over SSH.
4. [vz: add USB passthrough of host devices (Pull Request \#5790)](https://github.com/lima-vm/lima/pull/5790) (GitHub, 2026-11-11): Shows the menu step for a command-line tool, where you select the terminal app.
5. [Accessory Access](https://developer.apple.com/documentation/accessoryaccess.md) (Apple Developer Documentation, 2026): Apple's reference for the parent framework.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about Virtual Machine Accessories](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Virtual%20Machine%20Accessories%3A%20&process=Virtual%20Machine%20Accessories) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Virtual%20Machine%20Accessories%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
