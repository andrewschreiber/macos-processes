---
name: "MDRemoteServiceSupport"
summary: "Probably a helper of Apple's MobileDevice framework that lets Mac software reach services on Apple devices such as iPhones over RemoteXPC."
summary_basis: inferred
path: "/Library/Apple/System/Library/PrivateFrameworks/MobileDevice.framework/Versions/A/XPCServices/MDRemoteServiceSupport.xpc/Contents/MacOS/MDRemoteServiceSupport"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MDRemoteServiceSupport

Probably a helper of Apple's MobileDevice framework that lets Mac software reach services on Apple devices such as iPhones over RemoteXPC.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/mdremoteservicesupport)

## Why it gets busy

- One developer reported that macOS started it and other Apple helpers after a macOS virtual machine was installed on the host. ([github.com](https://github.com/jerryfane/macserve/issues/340), reported)

## Is MDRemoteServiceSupport a virus?

The genuine MDRemoteServiceSupport is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MDRemoteServiceSupport"' PID && echo "signed by Apple"
```

Apple's file is at `/Library/Apple/System/Library/PrivateFrameworks/MobileDevice.framework/Versions/A/XPCServices/MDRemoteServiceSupport.xpc/Contents/MacOS/MDRemoteServiceSupport`.

## Can I disable MDRemoteServiceSupport?

- Probably some connections to services on Apple devices, including devices being restored; the exact effect is not confirmed. (inferred)

## What does MDRemoteServiceSupport do?

This XPC service has no launchd job in the facts recorded here. Its entitlements name trusted and untrusted remote lockdown services, device administration through RemoteServiceDiscovery, and a remote restore service, which suggests that it handles both normal and restore connections.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Network:** Probably connects to Apple devices over a local link, not to internet servers, judging by its RemoteXPC and RemoteServiceDiscovery frameworks and a third-party network monitor vendor.

<details><summary>All 4 entitlements</summary>

**Other**

- `com.apple.mobile.lockdown.remote.trusted`
- `com.apple.mobile.lockdown.remote.untrusted`
- `com.apple.private.RemoteServiceDiscovery.device-admin`
- `com.apple.private.RestoreRemoteServices.restoreservice.remote`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Apple helpers started while no job runs stop the service until a person ends them](https://github.com/jerryfane/macserve/issues/340) (GitHub, 2026-12-26): Shows it appearing after a macOS VM install and staying alive in a GUI session with parent PID 1.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about MDRemoteServiceSupport](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MDRemoteServiceSupport%3A%20&process=MDRemoteServiceSupport) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MDRemoteServiceSupport%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
