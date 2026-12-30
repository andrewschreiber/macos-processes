---
name: "VNCPrivilegeProxy"
summary: "Helper daemon for the built-in screen sharing server, which lets other computers view or control this Mac."
summary_basis: documented
path: "/System/Library/CoreServices/RemoteManagement/AppleVNCServer.bundle/Contents/Support/VNCPrivilegeProxy"
kind: daemon
launchd_labels: ["com.apple.RemoteDesktop.PrivilegeProxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# VNCPrivilegeProxy

Helper daemon for the built-in screen sharing server, which lets other computers view or control this Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Screen Sharing, Remote Management |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26) |
| Discuss | [GitHub issues about VNCPrivilegeProxy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VNCPrivilegeProxy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VNCPrivilegeProxy%3A%20&process=VNCPrivilegeProxy) |

## What it does

launchd runs it as root under the job com.apple.RemoteDesktop.PrivilegeProxy, with a Mach service of the same name, from AppleVNCServer.bundle in the system's RemoteManagement folder. Apple's man page says it should not be run directly, and Apple does not describe which tasks it performs.

**History.** It is at least as old as macOS Mojave, whose man page for it is dated April 8, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.VNCPrivilegeProxy"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/AppleVNCServer.bundle/Contents/Support/VNCPrivilegeProxy`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Incoming screen sharing connections would probably fail or work only in part. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Screen Sharing. Remote Management, a separate switch there, cannot be on at the same time.

## What you can do

- If nobody needs remote access to this Mac's screen, turn off Screen Sharing in System Settings \> General \> Sharing. **Risk:** Other computers can no longer connect to this Mac's screen. ([documented](https://support.apple.com/guide/mac-help/mh11848))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.RemoteDesktop.PrivilegeProxy`.

## launchd jobs

- `com.apple.RemoteDesktop.PrivilegeProxy` (daemon): `/System/Library/LaunchDaemons/com.apple.RemoteDesktop.PrivilegeProxy.plist`

## Security history

- [CVE-2026-65400](https://support.apple.com/en-us/148170), fixed in macOS Tahoe 26.6.1: An attacker on the network may be able to authenticate to Screen Sharing without valid credentials. Apple names the component, not this process. Apple names the component Screen Sharing, not this process.
- [CVE-2026-43779](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: An app may be able to intercept network connections intended for another process. Apple names the component, not this process. Apple names the component Screen Sharing Server, not this process.
- [CVE-2026-43777](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: A remote attacker may be able to cause a denial of service. Apple names the component, not this process. Apple names the component Screen Sharing Server, not this process.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss VNCPrivilegeProxy

Seen it use too much CPU, or know what is missing here? [Open an issue about VNCPrivilegeProxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VNCPrivilegeProxy%3A%20&process=VNCPrivilegeProxy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VNCPrivilegeProxy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/vncprivilegeproxy.md)
