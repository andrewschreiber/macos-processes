---
name: "mobile_obliterator"
summary: "Probably the root daemon that wipes a Mac after Erase All Content and Settings or a remote erase command."
summary_basis: inferred
path: "/usr/libexec/mobile_obliterator"
kind: daemon
launchd_labels: ["com.apple.mobile.obliteration"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mobile\_obliterator

Probably the root daemon that wipes a Mac after Erase All Content and Settings or a remote erase command.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Erase All Content and Settings, Erase Assistant, Remote erase by device management |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mobile\_obliterator](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobile_obliterator%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobile_obliterator%3A%20&process=mobile_obliterator) |

## What it does

No Apple page found names the Mac version, so its exact role is inferred from its entitlements: destroying a storage key, NVMe sanitize, APFS snapshot revert and boot policy. launchd offers it as the Mach service com.apple.mobile.obliteration, so its presence alone does not show that an erase was requested.

**History.** The binary was already part of iOS by 2013, when an article described its rewrite to use XPC in iOS 7. Erase All Content and Settings came to the Mac with macOS 12. No source found says when this daemon first shipped in macOS.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobile_obliterator"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mobile_obliterator`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Local and remote erase would probably fail. (inferred)

**Supported way to turn it off.** No user switch found. On managed Macs, setting allowEraseContentAndSettings to false blocks Erase All Content and Settings, but is not known to stop the daemon itself.

## Why it gets busy

- An erase is under way, started from System Settings or by a remote command. (inferred)

## What you can do

- If a remote erase fails on a Mac with Apple silicon, check that the device management service holds its bootstrap token, which Apple lists as a requirement. **Risk:** Checking changes nothing, but a new erase command that succeeds destroys all user data. ([documented](https://support.apple.com/guide/deployment/dep0a819891e/web))
- If the erase says other volumes need to be erased, first remove any Windows partition with Boot Camp Assistant. **Risk:** Deletes Windows and all its files. ([documented](https://support.apple.com/102664))
- To prevent a fallback to obliteration, the macOS 11 behavior, set ObliterationBehavior to DoNotObliterate before a remote erase. **Risk:** If the preflight check or erase fails, the data stays on the Mac. ([documented](https://github.com/apple/device-management/blob/release/mdm/commands/device.erase.yaml))

## What it can reach

- **Entitlements:** 34, among them protected system storage (6), security controls (1), credentials and keys (4), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.obliteration`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`, `com.apple.rootless.storage.apfs_boot_mount`, `com.apple.rootless.volume.ISCRecovery`, `com.apple.rootless.volume.Preboot`, `com.apple.rootless.volume.Recovery`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.device`, `com.apple.keystore.fdr-access`, `com.apple.keystore.obliterate-d-key`, `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.AppleNVMeSanitize.allow`, `com.apple.afk.user`, `com.apple.private.IOAESAccelerator.fdr-key-handle`, `com.apple.private.WebClips.read-write`, `com.apple.private.admin.writeconfig`, `com.apple.private.apfs.revert-to-snapshot`, `com.apple.private.apfs.trim-active-file`, `com.apple.private.applesepmanager.allow`, `com.apple.private.erm.preboot`, `com.apple.private.findmymac.locking`, `com.apple.private.iomfb.set-block`, `com.apple.private.iowatchdog.user-access`, `com.apple.private.memorystatus`, `com.apple.private.security.disk-device-access`, `com.apple.private.security.install`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.storage.revoke-access`, `com.apple.private.vfs.snapshot`, `com.apple.private.xpc.launchd.obliterator`, `com.apple.security.exception.files.absolute-path.read-only`

</details>

## Management profile keys

- `allowEraseContentAndSettings`: Restriction in com.apple.applicationaccess for macOS 12.0 and later; false prevents Erase All Content and Settings. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.mobile.obliteration` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.obliteration.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [A (long) evening with Mobile\_Obliterator](https://newosxbook.com/articles/EveningWithMobileObliterator.html) (newosxbook.com, 2013-12-31): Reverse engineering of the iOS 7 version: launchd start, XPC service and the entitlement it checks.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss mobile\_obliterator

Seen it use too much CPU, or know what is missing here? [Open an issue about mobile\_obliterator](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobile_obliterator%3A%20&process=mobile_obliterator) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobile_obliterator%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mobile_obliterator.md)
