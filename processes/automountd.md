---
name: "automountd"
summary: "Mounts and unmounts network file systems on demand for autofs, following automounter maps such as those in /etc/auto_master."
summary_basis: documented
path: "/usr/libexec/automountd"
kind: daemon
launchd_labels: ["com.apple.automountd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# automountd

Mounts and unmounts network file systems on demand for autofs, following automounter maps such as those in /etc/auto\_master.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Network shares that mount when a folder is opened (autofs), Network home folders under /home, Automount maps from Open Directory or another directory service, /Network/Servers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about automountd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22automountd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=automountd%3A%20&process=automountd) |

## What it does

It runs as root and also lists the contents of automounted directories for autofs. The related automount command sets up the trigger points.

**History.** A June 2009 white paper describes autofs as new in Mac OS X 10.5 Leopard. The automountd man page is dated April 2007.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.automountd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/automountd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shares defined in automounter maps would not mount when opened. (inferred)
- Network home folders mounted through autofs would not be available. (inferred)

## Why it gets busy

- An app or user opens a path that an automounter map covers. (documented)
- An automounted file system reaches the idle timeout, 1 hour by default, and is due to be unmounted. ([documented](https://keith.github.io/xcode-man-pages/autofs.conf.5.html))

**Normal or not?** It can appear when something touches an automounted path. Idle shares are unmounted after 1 hour by default, so a disappearing unused share can be normal.

## What you can do

- After you edit /etc/auto\_master or another map, run: sudo automount -vc. It rereads the maps and has automountd flush its cache. **Risk:** Also tries to unmount top-level autofs mounts whose maps are gone. ([documented](https://keith.github.io/xcode-man-pages/automount.8.html))
- If shares stop working after a macOS update, check whether it replaced /etc/auto\_master. Add your entries again, then run: sudo automount -vc. **Risk:** A later update can overwrite it again. ([reported](https://gist.github.com/rudelm/7bcc905ab748ab9879ea))
- To find out why a mount fails, set AUTOMOUNTD\_VERBOSE=TRUE in /etc/autofs.conf for more detailed logs. **Risk:** More log messages; set it back afterward. ([documented](https://keith.github.io/xcode-man-pages/autofs.conf.5.html))
- If idle shares unmount too soon, raise AUTOMOUNT\_TIMEOUT in /etc/autofs.conf (in seconds, default 3600). **Risk:** Unused shares stay mounted longer. ([documented](https://keith.github.io/xcode-man-pages/autofs.conf.5.html))

## What it can reach

- **Entitlements:** 2, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.automountd`.
- **Network:** It mounts from the file servers named in the maps, for example NFS or SMB. Maps can also come from a directory service such as Open Directory.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.network.heritable`

**Other:** `com.apple.private.apfs.create-synthetic-symlink-folder`

</details>

## Files

- `/etc/autofs.conf`: Settings such as timeout, logging and default mount options. ([source](https://keith.github.io/xcode-man-pages/autofs.conf.5.html))
- `/etc/auto_master`: Master map of directories to automount and the map for each. ([source](https://keith.github.io/xcode-man-pages/auto_master.5.html))
- `/etc/auto_home`: Map for entries under /home. ([source](https://lowendmac.com/2009/introduction-to-autofs-in-mac-os-x/))
- `/System/Library/LaunchDaemons/com.apple.automountd.plist`: launchd job that starts it on demand.

## launchd jobs

- `com.apple.automountd` (daemon): `/System/Library/LaunchDaemons/com.apple.automountd.plist`

## Security history

- [CVE-2026-84568](https://support.apple.com/en-us/149042), fixed in macOS Tahoe 26.7: An attacker with control of a network directory server may be able to execute arbitrary code with root privileges. Apple names the component autofs, not this process.
- [CVE-2026-84570](https://support.apple.com/en-us/149042), fixed in macOS Tahoe 26.7: An app may be able to bypass Gatekeeper checks. Apple names the component autofs, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Fix for replicated server entries in Leopard autofs](https://hea-www.harvard.edu/~fine/OSX/autofs-repl-fix.html) (hea-www.harvard.edu, 2008-04-14): Traces a Leopard bug with replicated servers to the automountd source. The author notes it was fixed in 10.6.
2. [Use autofs on Mac OS X to mount network shares automatically during access](https://gist.github.com/rudelm/7bcc905ab748ab9879ea) (gist.github.com): SMB setup steps, with comments on mount paths, root-owned mounts and updates that replace auto\_master.
3. [Autofs: Automatically Mounting Network File Shares in Mac OS X](https://github.com/seamusdemora/seamusdemora.github.io/blob/master/AutoFS.md) (github.com, 2009-06): 2009 technical white paper on maps, timeouts and authentication. Old, but detailed.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss automountd

Seen it use too much CPU, or know what is missing here? [Open an issue about automountd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=automountd%3A%20&process=automountd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22automountd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/automountd.md)
