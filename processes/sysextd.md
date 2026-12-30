---
name: "sysextd"
summary: "Manages system extensions: drivers, network filters and security modules that apps install to run outside the kernel. Starts on demand."
summary_basis: documented
path: "/System/Library/Frameworks/SystemExtensions.framework/Versions/A/Helpers/sysextd"
kind: daemon
launchd_labels: ["com.apple.sysextd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sysextd

Manages system extensions: drivers, network filters and security modules that apps install to run outside the kernel. Starts on demand.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Login Items & Extensions in System Settings, Third-party security apps that use Endpoint Security, VPN, firewall and content filter apps that use Network Extension, Third-party hardware drivers built with DriverKit |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about sysextd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sysextd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sysextd%3A%20&process=sysextd) |

## What it does

Extensions ship inside an app's bundle; activation checks the app's location, code signature, entitlements and identifiers. sysextd runs as root, and Apple says users should not start it by hand.

**History.** Introduced in macOS Catalina 10.15, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sysextd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/SystemExtensions.framework/Versions/A/Helpers/sysextd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps probably cannot activate, update or remove system extensions. (inferred)
- New security, VPN, filter or driver apps that need a system extension probably cannot finish setup. (inferred)

## Why it gets busy

- An app asks to activate or update its extension, and the system verifies it. ([documented](https://developer.apple.com/documentation/systemextensions/installing-system-extensions-and-drivers.md))
- A system extension profile is installed or removed, which since macOS 11.3 can change extension states. ([documented](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))
- It crashes and restarts while handling an extension stuck between two versions. ([reported](https://developer.apple.com/forums/thread/657162))

## What you can do

- Run "systemextensionsctl list" in Terminal to list installed system extensions. **Risk:** None; read-only. ([documented](https://developer.apple.com/documentation/systemextensions/installing-system-extensions-and-drivers.md))
- If an extension outlives its deleted app, open System Settings \> General \> Login Items & Extensions, show extensions By Category, click the info button for Network Extensions, and choose Delete Extension. **Risk:** The owning app loses that function, such as its firewall or VPN. Steps come from a macOS 26 report and cover network extensions. ([reported](https://obdev.at/blog/deletion-impossible-2))
- If sysextd crashes on every request for one extension, restart the Mac and retry; one developer reported that this cleared the crash. **Risk:** Unsaved work can be lost. Cause not found, so the crash may return. ([reported](https://developer.apple.com/forums/thread/746294))
- Developers: if activation fails with "Extension not found in App bundle", name the extension bundle exactly after its bundle identifier. **Risk:** The app must be rebuilt and re-signed. ([documented](https://developer.apple.com/forums/thread/824746))

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.sysextd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SystemExtensionManagement`

**Other:** `com.apple.private.allow-bless`, `com.apple.private.launchservices.allowedtolaunchinothersessions`

</details>

## Files

- `/Library/SystemExtensions`: System extensions and data it manages, per its man page. ([source](https://leancrew.com/all-this/man/man8/sysextd.html))

## Management profile keys

- `com.apple.system-extension-policy: AllowedSystemExtensions`: Maps team identifiers to allowed bundle identifiers. A pending allowed extension completes activation; removing the payload deactivates it. ([source](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))
- `com.apple.system-extension-policy: AllowUserOverrides`: With several profiles installed, this is false if any one sets it to false. ([source](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))
- `com.apple.system-extension-policy: NonRemovableSystemExtensions`: Maps team identifiers to bundle identifiers of non-removable extensions. ([source](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))

## launchd jobs

- `com.apple.sysextd` (daemon): `/System/Library/LaunchDaemons/com.apple.sysextd.plist`

## Security history

- [CVE-2025-24135](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: An app may be able to gain elevated privileges. Apple names the component System Extensions, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [sysextd silently fails to realize a signed DriverKit extension after "attempting to realize"](https://developer.apple.com/forums/thread/824746) (Apple Developer Forums, 2026-04): An Apple engineer explains a failed activation on macOS 26.4.1: the bundle name did not match its identifier.
2. [Deletion Impossible 2](https://obdev.at/blog/deletion-impossible-2) (Objective Development, 2025-09-29): Shows how to find and delete an extension that macOS 26 leaves behind after app deletion.
3. [I Hate Black Boxes: An Apple Love Story, Part ${random}: System Extensions](https://developer.apple.com/forums/thread/746294) (Apple Developer Forums, 2024-02): A developer sees sysextd crash on each extension request until a restart.
4. [NE SystemExtension upgrade deadlock (OSSystemExtensionErrorDomain 1)](https://developer.apple.com/forums/thread/657162) (Apple Developer Forums, 2020-08): Logs of crashes on an extension stuck between versions, with Apple staff replies but no confirmed fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss sysextd

Seen it use too much CPU, or know what is missing here? [Open an issue about sysextd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sysextd%3A%20&process=sysextd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sysextd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sysextd.md)
