---
name: "endpointsecurityd"
summary: "Starts security apps' Endpoint Security system extensions and monitors the health of their clients."
summary_basis: documented
path: "/usr/libexec/endpointsecurityd"
kind: daemon
launchd_labels: ["com.apple.endpointsecurity.endpointsecurityd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# endpointsecurityd

Starts security apps' Endpoint Security system extensions and monitors the health of their clients.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/endpointsecurityd)

## What you can do

- "Namespace ENDPOINTSECURITY, Code 2" in a security app's crash reports means its client missed a message deadline. The vendor probably has to fix this. **Risk:** None to the Mac. Crash reports can contain app names and file paths. ([developer.apple.com](https://developer.apple.com/forums/thread/816553), reported)
- Switching off a security product's extension in System Settings \> General \> Login Items & Extensions \> Endpoint Security Extensions (Info button) may show whether it is involved. **Risk:** The product probably stops monitoring system events through this extension. On a managed Mac, ask the administrator first. ([support.apple.com](https://support.apple.com/en-ie/guide/mac-help/mtusr003/27/mac), inferred)

## Is endpointsecurityd a virus?

The genuine endpointsecurityd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.endpointsecurityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/endpointsecurityd`.

## Can I disable endpointsecurityd?

- Security products' Endpoint Security system extensions would probably not start. (inferred)
- Endpoint Security clients would probably lose health monitoring and the watchdog. (inferred)

**Supported way to turn it off.** No switch for the daemon itself was found. Individual extensions can be switched in System Settings \> General \> Login Items & Extensions \> Endpoint Security Extensions (Info button).

## What does endpointsecurityd do?

The extensions receive system events and can allow or deny some of them. The daemon runs as root from launchd, is separate from the EndpointSecurity kernel extension, and has entitlements to read, modify and delete privacy permission (TCC) records.

**Starts.** Restarted under conditions.

**Connected with.** Third-party antivirus and endpoint detection (EDR) apps, Endpoint Security Extensions in System Settings, System extensions, Endpoint Security framework.

**History.** Jonathan Levin's article describes it as a new user mode daemon in macOS 10.15 Catalina. Its man page is dated November 27, 2018.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 8, among them private user data (3), protected system storage (1), security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.endpointsecurity.endpointsecurityd.mig`, `com.apple.endpointsecurity.endpointsecurityd.xpc`, `com.apple.endpointsecurity.system-extensions`.

<details><summary>All 8 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`

**Protected system storage**

- `com.apple.private.security.storage.SystemExtensionManagement`

**Security controls**

- `com.apple.private.endpoint-security.manager`

**Other**

- `com.apple.private.system-extensions.extension-point`
- `com.apple.private.xpc.protected-services`
- `com.apple.private.xpc.smd-job-submit`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.endpointsecurity.endpointsecurityd.plist`: The daemon's launchd job, as listed in its man page. ([source](https://newosxbook.com/articles/eps.html))
- `/Library/SystemExtensions/EndpointSecurity/.launch_esd`: Watched by the launchd job's KeepAlive condition in macOS 10.15. Not confirmed for current versions. ([source](https://newosxbook.com/articles/eps.html))

## Management profile keys

- `AllowedSystemExtensions (com.apple.system-extension-policy)`: Maps team identifiers to bundle identifiers of allowed system extensions. Since macOS 11.3, removing a payload that allows an active extension deactivates it. ([source](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))
- `AllowedSystemExtensionTypes (com.apple.system-extension-policy)`: Maps team identifiers to system extensions, not the daemon. ([source](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))
- `NonRemovableFromUISystemExtensions (com.apple.system-extension-policy)`: Maps team identifiers to bundle identifiers of non-removable extensions. ([source](https://developer.apple.com/documentation/devicemanagement/systemextensions.md))

## launchd jobs

- `com.apple.endpointsecurity.endpointsecurityd` (daemon): `/System/Library/LaunchDaemons/com.apple.endpointsecurity.endpointsecurityd.plist`

## Security history

- [CVE-2019-8805](https://support.apple.com/HT210722), fixed in macOS Catalina 10.15.1: An application may be able to execute arbitrary code with system privileges. Apple names the component System Extensions, not this process.

## Discussion elsewhere

1. [Stuck threads in Endpoint Security extension](https://developer.apple.com/forums/thread/773820) (Apple Developer Forums, 2025-02): An Apple engineer explains how an extension can deadlock itself at boot and be killed, without naming the daemon.
2. [My EndpointSecurity Client process is kicked by OS on Mac sleep/wake cycle](https://developer.apple.com/forums/thread/816553) (Apple Developer Forums, 2026-02): An Apple engineer explains deadline terminations of security clients around sleep and wake, without naming the daemon.
3. [Endpoint Security](https://newosxbook.com/articles/eps.html) (newosxbook.com): Shows how the daemon, kernel extension and client library communicate in macOS 10.15.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about endpointsecurityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=endpointsecurityd%3A%20&process=endpointsecurityd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22endpointsecurityd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
