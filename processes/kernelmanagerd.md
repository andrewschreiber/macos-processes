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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | Third-party kernel extensions, Driver extensions, System Settings \> Privacy & Security (extension approval), kmutil command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about kernelmanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kernelmanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kernelmanagerd%3A%20&process=kernelmanagerd) |

## What it does

It is the kernel extension server, a root daemon that launchd starts at load. It answers requests from the kernel and from other processes, including the kmutil command. It loads a kext only if the kext is already in a loaded collection. Otherwise it builds the kext into the auxiliary kext collection, which takes effect after a restart. It also watches /Library/Extensions so that installers can add and remove kexts.

**History.** macOS 11 Big Sur replaced prelinked kernels with kext collections, including the auxiliary one for third-party kexts. Reports of high CPU use date from late 2020, after the Big Sur upgrade.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kernelmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kernelmanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.77 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 6.8 to 7.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Requests to load or unload kexts, including from kmutil, would probably fail. ([inferred](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))
- Driver extensions may not launch, so devices that rely on them may not work. ([inferred](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))
- The auxiliary collection may not reflect newly installed or removed kexts. ([inferred](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))

## Why it gets busy

- A kext was probably added, removed or requested, so the auxiliary collection must be rebuilt. ([inferred](https://keith.github.io/xcode-man-pages/kernelmanagerd.8.html))
- Incompatible third-party software with a kext. Users reported high CPU use after upgrading to macOS 11 Big Sur, naming Malwarebytes, Sophos and Karabiner Elements among others. ([reported](https://macreports.com/kernelmanagerd-causing-high-cpu-usage-battery-drain/))

## What you can do

- In /Library/Extensions, find third-party kexts (ignore AppleMobileDevice, HighPointIOP, HighPointRR and SoftRAID), update or uninstall the app that owns the kext, then restart. **Risk:** Hardware or software that depends on the kext may stop working. ([reported](https://macreports.com/kernelmanagerd-causing-high-cpu-usage-battery-drain/))
- For an orphaned kext, remove dependent apps and kexts, run sudo kmutil unload -b with its bundle identifier, delete it from /Library/Extensions, then restart to rebuild the auxiliary collection. **Risk:** Services that still use the kext could have problems; other kexts may depend on it. ([reported](https://eclecticlight.co/2024/12/03/managing-kernel-extensions/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 23, among them private user data (1), protected system storage (5), security controls (2), credentials and keys (2), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.KernelExtensionServer`, `com.apple.KernelManagementPingServer`, `com.apple.kernelmanagerd.system-extensions`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.SystemExtensionManagement`, `com.apple.rootless.storage.KernelExtensionManagement`, `com.apple.rootless.storage.KernelExtensionStaging`, `com.apple.rootless.volume.Preboot`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.security.bootpolicy`, `com.apple.private.security.syspolicy.kext-management`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.private.iokit.nvram-panicmedic`, `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.kernel.get-kext-info`, `com.apple.private.kernelmanagement.helper`

**Other:** `com.apple.private.KextAudit.user-access`, `com.apple.private.allow-bless`, `com.apple.private.security.iocatalog-management`, `com.apple.private.security.kext-collection-management`, `com.apple.private.security.kext-management`, `com.apple.private.spawn-driver`, `com.apple.private.storagekitd.statuschange`, `com.apple.private.system-extensions.extension-point`, `com.apple.private.xpc.launchd.job-manager`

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [rebuild/restart extension loop after Sonoma 14.6.1 upgrade](https://github.com/macfuse/macfuse/issues/1033) (GitHub, 2024-09): A repeating rebuild and restart prompt, with kmutil output. The macFUSE maintainer blames a macOS bug.
2. [Managing kernel extensions](https://eclecticlight.co/2024/12/03/managing-kernel-extensions/) (The Eclectic Light Company, 2024-12-03): Explains the three kernel collections and gives full steps to remove an orphaned kext.
3. [Can't load KEXT in VMs on M1](https://developer.apple.com/forums/thread/713322) (Apple Developer Forums, 2022-08-29): Daemon log lines from a failed kext build in macOS VMs, with later reports through macOS 14.4.1.
4. [kernelmanagerd process using high CPU](https://appletoolbox.com/kernelmanagerd-process-using/) (AppleToolBox, 2020-11-17): The author's own Big Sur case, plus reader comments naming more apps.
5. [KernelManagerd Causing High CPU Usage & Battery Drain](https://macreports.com/kernelmanagerd-causing-high-cpu-usage-battery-drain/) (macReports, 2020-12-13): Lists third-party apps that users tied to high CPU use after the Big Sur upgrade.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss kernelmanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about kernelmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kernelmanagerd%3A%20&process=kernelmanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kernelmanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kernelmanagerd.md)
