---
name: "xsand"
summary: "The management daemon for Xsan, Apple's file system for sharing storage volumes between Macs on a storage area network."
summary_basis: documented
path: "/System/Library/Filesystems/acfs.fs/Contents/bin/xsand"
kind: daemon
launchd_labels: ["com.apple.xsan"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# xsand

The management daemon for Xsan, Apple's file system for sharing storage volumes between Macs on a storage area network.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Xsan shared volumes, Quantum StorNext volumes mounted on a Mac, The xsanctl command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about xsand](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xsand%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xsand%3A%20&process=xsand) |

## What it does

launchd runs it as root through the com.apple.xsan job and keeps it alive; the man page says it has no configuration options and should not be run manually. The related admin tool xsanctl creates and administers Xsan networks and mounts volumes.

**History.** An Apple article about OS X Lion already names xsand. macOS Server 5.12 removed the Xsan interface, and since macOS Big Sur the command-line management tools are built into macOS, without macOS Server.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xsand"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Filesystems/acfs.fs/Contents/bin/xsand`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably mounting and SAN management of Xsan and StorNext volumes on this Mac. Ordinary local disks do not use Xsan. (inferred)

## What you can do

- If an Xsan volume did not mount at startup, an administrator can run: xsanctl mount VolumeName. Apple's article covers El Capitan and Sierra. **Risk:** Does not fix the cause of the startup failure. ([documented](https://support.apple.com/en-us/HT205706))
- If Xsan Admin still shows "fsmpm not running" after a restart and a reload of com.apple.xsan, check in Terminal for the hidden file .auth\_secret in /Library/Preferences/Xsan. If it is missing, Apple's archived article for Lion and Mountain Lion says to copy it from a working client or controller, then restart. **Risk:** The file is a SAN secret, so copy it only over a trusted path. The advice may not match current macOS. ([documented](https://support.apple.com/en-ae/101152))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 3, among them private user data (1). They show what it may do, not what it does.
- **Network:** Apple describes traffic for Xsan as a whole, not xsand alone: clients exchange metadata with metadata controllers over Ethernet and move file data over Fibre Channel, or over Ethernet with Distributed LAN Client.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.vfs.fsevents-watcher`, `com.apple.security.allow-coredump`

</details>

## Files

- `/Library/Preferences/Xsan/fsnameservers`: Lists the SAN's file system name server coordinators. Apple's page does not say which process reads it. ([source](https://support.apple.com/HT205333))
- `/Library/Preferences/Xsan/.auth_secret`: Hidden Xsan authentication secret, documented by Apple for Lion and Mountain Lion. ([source](https://support.apple.com/en-ae/101152))

## Management profile keys

- `com.apple.xsan`: Configures the Mac as an Xsan client, with keys such as sanName, sanConfigURLs, fsnameservers, sanAuthMethod and sharedSecret. Only one per Mac is allowed. ([source](https://support.apple.com/HT205333))
- `com.apple.xsan.preferences: onlyMount, denyMount`: Sets which Xsan or StorNext volumes the client tries to mount at startup. An administrator can still mount others with xsanctl. ([source](https://support.apple.com/HT205333))
- `com.apple.xsan.preferences: useDLC, preferDLC, denyDLC`: Controls whether StorNext volumes may mount with Distributed LAN Client instead of Fibre Channel. ([source](https://support.apple.com/HT205333))

## launchd jobs

- `com.apple.xsan` (daemon): `/System/Library/LaunchDaemons/com.apple.xsan.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [If your Xsan volume doesn't automatically mount at startup](https://support.apple.com/en-us/HT205706) (support.apple.com, 2023-10-19): Covers startup mount failures on El Capitan and Sierra, including how to delay Xsan startup.
2. [Xsan volume may not mount, fsmpm may not run after migrating from Mac OS X v10.6 to OS X Lion](https://support.apple.com/en-la/101025) (support.apple.com, 2023-08-10): Apple's archived article that names xsand and gives the steps to enable Xsan after a migration to Lion.
3. [About Xsan configuration profiles](https://support.apple.com/HT205333) (support.apple.com, 2023-10-19): Describes every key in the two Xsan payloads.
4. [About Xsan in macOS Server 5.11.1 and macOS Server 5.12](https://support.apple.com/en-ca/101843) (support.apple.com, 2025-03-21): Explains the move from macOS Server to built-in xsanctl, and StorNext 7 compatibility.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem

## Discuss xsand

Seen it use too much CPU, or know what is missing here? [Open an issue about xsand](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xsand%3A%20&process=xsand) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xsand%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xsand.md)
