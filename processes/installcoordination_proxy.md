---
name: "installcoordination_proxy"
summary: "Lets another device or connected host query app install records and send app installs over Apple's RemoteXPC."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/InstallCoordination.framework/Support/installcoordination_proxy"
kind: daemon
launchd_labels: ["com.apple.installcoordination_proxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# installcoordination\_proxy

Lets another device or connected host query app install records and send app installs over Apple's RemoteXPC.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_installcoordinationd |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about installcoordination\_proxy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installcoordination_proxy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installcoordination_proxy%3A%20&process=installcoordination_proxy) |

## What it does

Part of Apple's private InstallCoordination framework, it runs as \_installcoordinationd, and its entitlements also cover uninstalling apps, though no source found describes when a Mac uses it. The developer of pymobiledevice3 reports that it returns an app's LaunchServices install record, including install path and a persistent identifier, and that the binary is shared with iOS, but the macOS version identifies apps by path instead of bundle ID.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.installcoordination_proxy"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/InstallCoordination.framework/Support/installcoordination_proxy`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably remote app installs and install record queries. ([inferred](https://github.com/doronz88/pymobiledevice3/pull/1823))

## Why it gets busy

- Probably a remote app install, with the app payload streamed through a separate file transfer. ([inferred](https://github.com/doronz88/pymobiledevice3/pull/1823))

## What it can reach

- **Entitlements:** 7, among them protected system storage (1). They show what it may do, not what it does.
- **Network:** On iOS, it is offered to a connected host as com.apple.remote.installcoordination\_proxy; an iOS 18 beta service list shows callers need the entitlement com.apple.private.InstallCoordinationRemote. No source found describes its connections on a Mac.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.installcoordinationd`

**Other:** `com.apple.private.InstallCoordination.allowed`, `com.apple.private.InstallCoordination.overridePlaceholderDisposition`, `com.apple.private.InstallCoordination.uninstall`, `com.apple.private.MobileInstallationHelperService.InstallCoordinationProxyOpsEnabled`, `com.apple.private.MobileInstallationHelperService.allowed`, `com.apple.private.mobileinstall.allowedSPI`

</details>

## launchd jobs

- `com.apple.installcoordination_proxy` (daemon): `/System/Library/LaunchDaemons/com.apple.installcoordination_proxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [pymobiledevice3 pull request \#1823](https://github.com/doronz88/pymobiledevice3/pull/1823) (GitHub, 2026-08-07): Describes the service's requests and replies, and macOS and iOS differences.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss installcoordination\_proxy

Seen it use too much CPU, or know what is missing here? [Open an issue about installcoordination\_proxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installcoordination_proxy%3A%20&process=installcoordination_proxy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installcoordination_proxy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/installcoordination_proxy.md)
