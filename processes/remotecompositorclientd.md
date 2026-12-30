---
name: "remotecompositorclientd"
summary: "Probably the Mac side of spatial rendering to Apple Vision Pro, helping Mac apps show immersive content on a connected headset."
summary_basis: inferred
path: "/usr/libexec/remotecompositorclientd"
kind: agent
launchd_labels: ["com.apple.remotecompositorclientd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# remotecompositorclientd

Probably the Mac side of spatial rendering to Apple Vision Pro, helping Mac apps show immersive content on a connected headset.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/remotecompositorclientd)

## Why it gets busy

- Probably when a Mac app streams an immersive space to an Apple Vision Pro; no report of high resource use was found. (inferred)

## Is remotecompositorclientd a virus?

The genuine remotecompositorclientd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CompositorServices.RemoteClient"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/remotecompositorclientd`.

## Can I disable remotecompositorclientd?

- Mac apps probably could not present immersive content on an Apple Vision Pro. (inferred)

## What does remotecompositorclientd do?

No Apple page or public report naming this process was found, but it is a launchd agent that runs as the logged-in user, links Apple's CompositorServices and private RemoteCompositorServices frameworks, and registers services for a remote compositor client and a head-mounted display (hmd). Apple documents a matching feature, RemoteImmersiveSpace, which lets a Mac app present compositor content on a visionOS device the user chooses, but does not tie it to this process by name.

**Starts.** On demand.

**Connected with.** Apple Vision Pro, Mac apps that open a RemoteImmersiveSpace.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 22, among them kernel and hardware (1), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.CompositorServices.CLI`, `com.apple.CompositorServices.RemoteClient`, `com.apple.wakeboard.hmdpresentable.owner`.
- **Network:** Probably sends rendered content to the user's Apple Vision Pro, inferred from entitlements for network client and server use, multicast, Wi-Fi peer-to-peer and video conferencing. No source documents its actual connections.

<details><summary>All 22 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.networking.multicast`
- `com.apple.networkd_privileged`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `com.apple.mediacontinuitykit.coex`
- `com.apple.private.application-service-browse`
- `com.apple.private.arkit.authorization`
- `com.apple.private.memory.ownership_transfer`
- `com.apple.private.neagent`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.rtcreportingd`
- `com.apple.private.security.arkit`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.tailspin.dump-output`
- `com.apple.videoconference.allow-conferencing`
- `com.apple.wifi.manager-access`
- `com.apple.wifip2pd`

</details>

## launchd jobs

- `com.apple.remotecompositorclientd` (agent): `/System/Library/LaunchAgents/com.apple.remotecompositorclientd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about remotecompositorclientd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remotecompositorclientd%3A%20&process=remotecompositorclientd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remotecompositorclientd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
