---
name: "kernelmanagerd"
summary: "Loads kernel extensions (kexts), builds approved third-party kexts into a collection for the next restart, and launches driver extensions."
summary_basis: documented
path: "/usr/libexec/kernelmanagerd"
kind: daemon
launchd_labels: ["com.apple.kernelmanagerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kernelmanagerd

Loads kernel extensions (kexts), builds approved third-party kexts into a collection for the next restart, and launches driver extensions.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/kernelmanagerd)

## Why is kernelmanagerd using so much CPU?

- A kext was probably added, removed or requested, so the auxiliary collection must be rebuilt. ([keith.github.io](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html), inferred)
- Incompatible third-party software with a kext. Users reported high CPU use after upgrading to macOS 11 Big Sur, naming Malwarebytes, Sophos and Karabiner Elements among others. ([macreports.com](https://macreports.com/kernelmanagerd-causing-high-cpu-usage-battery-drain/), reported)

## What you can do

- In /Library/Extensions, find third-party kexts (ignore AppleMobileDevice, HighPointIOP, HighPointRR and SoftRAID), update or uninstall the app that owns the kext, then restart. **Risk:** Hardware or software that depends on the kext may stop working. ([macreports.com](https://macreports.com/kernelmanagerd-causing-high-cpu-usage-battery-drain/), reported)
- For an orphaned kext, remove dependent apps and kexts, run sudo kmutil unload -b with its bundle identifier, delete it from /Library/Extensions, then restart to rebuild the auxiliary collection. **Risk:** Services that still use the kext could have problems; other kexts may depend on it. ([eclecticlight.co](https://eclecticlight.co/2024/12/03/managing-kernel-extensions/), reported)

## Is kernelmanagerd a virus?

The genuine kernelmanagerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.kernelmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kernelmanagerd`.

## Can I disable kernelmanagerd?

- Requests to load or unload kexts, including from kmutil, would probably fail. ([keith.github.io](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html), inferred)
- Driver extensions may not launch, so devices that rely on them may not work. ([keith.github.io](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html), inferred)
- The auxiliary collection may not reflect newly installed or removed kexts. ([keith.github.io](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html), inferred)

## What does kernelmanagerd do?

It is the kernel extension server, a root daemon that launchd starts at load. It answers requests from the kernel and from other processes, including the kmutil command. It loads a kext only if the kext is already in a loaded collection. Otherwise it builds the kext into the auxiliary kext collection, which takes effect after a restart. It also watches /Library/Extensions so that installers can add and remove kexts.

**Starts.** At startup.

**Connected with.** Third-party kernel extensions, Driver extensions, System Settings \> Privacy & Security (extension approval), kmutil command.

**History.** macOS 11 Big Sur replaced prelinked kernels with kext collections, including the auxiliary one for third-party kexts. Reports of high CPU use date from late 2020, after the Big Sur upgrade.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.77 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 6.8 to 7.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 23, among them private user data (1), protected system storage (5), security controls (2), credentials and keys (2), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.KernelExtensionServer`, `com.apple.KernelManagementPingServer`, `com.apple.kernelmanagerd.system-extensions`.

<details><summary>All 23 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.SystemExtensionManagement`
- `com.apple.rootless.storage.KernelExtensionManagement`
- `com.apple.rootless.storage.KernelExtensionStaging`
- `com.apple.rootless.volume.Preboot`
- `com.apple.rootless.volume.iSCPreboot`

**Security controls**

- `com.apple.private.security.bootpolicy`
- `com.apple.private.security.syspolicy.kext-management`

**Credentials and keys**

- `com.apple.keystore.filevault`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.private.iokit.nvram-panicmedic`
- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.private.kernel.get-kext-info`
- `com.apple.private.kernelmanagement.helper`

**Other**

- `com.apple.private.KextAudit.user-access`
- `com.apple.private.allow-bless`
- `com.apple.private.security.iocatalog-management`
- `com.apple.private.security.kext-collection-management`
- `com.apple.private.security.kext-management`
- `com.apple.private.spawn-driver`
- `com.apple.private.storagekitd.statuschange`
- `com.apple.private.system-extensions.extension-point`
- `com.apple.private.xpc.launchd.job-manager`

</details>

## Files

- `/Library/KernelCollections`: Holds the auxiliary kext collection. ([source](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))
- `/Library/Extensions`: Writable folder where installers put kexts. The daemon watches it for changes. ([source](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))
- `/System/Library/KernelCollections`: Standard system location of kext collections. ([source](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))
- `/System/Library/Frameworks/KernelManagement.framework/Resources/com.apple.kernelmanagement.plist`: Configures the repositories and default paths that the daemon and kmutil use. ([source](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))

## Management profile keys

- `AllowedKernelExtensions (com.apple.syspolicy.kernel-extension-policy)`: Sets allowed kernel extensions by team identifier and bundle identifier. ([source](https://developer.apple.com/documentation/devicemanagement/systempolicykernelextensions.md))
- `AllowNonAdminUserApprovals (com.apple.syspolicy.kernel-extension-policy)`: Lets non-administrators approve kernel extensions. ([source](https://support.apple.com/en-by/102026))
- `AllowedSystemExtensions (com.apple.system-extension-policy)`: Sets allowed system extensions by team identifier and bundle identifier. ([source](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))

## launchd jobs

- `com.apple.kernelmanagerd` (daemon): `/System/Library/LaunchDaemons/com.apple.kernelmanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [rebuild/restart extension loop after Sonoma 14.6.1 upgrade](https://github.com/macfuse/macfuse/issues/1033) (GitHub, 2024-09): A repeating rebuild and restart prompt, with kmutil output. The macFUSE maintainer blames a macOS bug.
2. [Managing kernel extensions](https://eclecticlight.co/2024/12/03/managing-kernel-extensions/) (The Eclectic Light Company, 2024-12-03): Explains the three kernel collections and gives full steps to remove an orphaned kext.
3. [Can't load KEXT in VMs on M1](https://developer.apple.com/forums/thread/713322) (Apple Developer Forums, 2022-08-29): Daemon log lines from a failed kext build in macOS VMs, with later reports through macOS 14.4.1.
4. [kernelmanagerd process using high CPU](https://appletoolbox.com/kernelmanagerd-process-using/) (AppleToolBox, 2020-11-17): The author's own Big Sur case, plus reader comments naming more apps.
5. [KernelManagerd Causing High CPU Usage & Battery Drain](https://macreports.com/kernelmanagerd-causing-high-cpu-usage-battery-drain/) (macReports, 2020-12-13): Lists third-party apps that users tied to high CPU use after the Big Sur upgrade.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about kernelmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kernelmanagerd%3A%20&process=kernelmanagerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kernelmanagerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
