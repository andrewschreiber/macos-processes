---
name: "findmybeaconingd"
summary: "Manages the Mac's own Find My beaconing, the Bluetooth signal that lets nearby Apple devices help locate it when offline."
summary_basis: documented
path: "/usr/libexec/findmybeaconingd"
kind: daemon
launchd_labels: ["com.apple.findmy.findmybeaconingd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# findmybeaconingd

Manages the Mac's own Find My beaconing, the Bluetooth signal that lets nearby Apple devices help locate it when offline.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Find My, Find My Mac, Find My network (offline finding) |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about findmybeaconingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmybeaconingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmybeaconingd%3A%20&process=findmybeaconingd) |

## What it does

launchd runs it as root, and it offers other processes the service com.apple.findmy.LocalBeaconing; its man page is titled FindMyBeaconDaemon. On iOS 26.5, a researcher's logs show the process of the same name answering requests for beaconing keys, each valid for 15 minutes, and Apple says the broadcast public key is replaced about that often.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.findmy.findmybeaconingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/findmybeaconingd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.4 to 2.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the Mac can no longer be found through the Find My network while offline. (inferred)

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> See All \> Find My Mac \> Find My network turns off offline finding. No source confirms that the process then stops.

## What it can reach

- **Entitlements:** 16, among them credentials and keys (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.findmy.LocalBeaconing`, `com.apple.findmy.findmybeaconingd.push`.
- **Network:** It is entitled to make outgoing connections and probably receives Apple push notifications through com.apple.findmy.findmybeaconingd.push. No source lists its servers.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.bak`, `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.system-container`, `com.apple.security.ts.application-group-support`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.timed`, `platform-application`

</details>

## Management profile keys

- `allowFindMyDevice (com.apple.applicationaccess)`: If false, disables Find My Device in the Find My app (macOS 10.15 or later). Apple does not say that it stops this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.findmy.findmybeaconingd` (daemon): `/System/Library/LaunchDaemons/com.apple.findmy.findmybeaconingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple's FindMy network](https://www.mennovanveenendaal.com/posts/Apple's-Find-My-network/) (mennovanveenendaal.com, 2026-07-01): iOS 26.5 unified log analysis showing this process returning beaconing keys, next to searchpartyd and bluetoothd.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss findmybeaconingd

Seen it use too much CPU, or know what is missing here? [Open an issue about findmybeaconingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmybeaconingd%3A%20&process=findmybeaconingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmybeaconingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmybeaconingd.md)
