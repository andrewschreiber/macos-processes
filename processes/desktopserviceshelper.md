---
name: "DesktopServicesHelper"
summary: "Copies files for the Finder and handles operations needing elevated rights, such as moving protected files, setting permissions and Trash work."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/DesktopServicesPriv.framework/Resources/DesktopServicesHelper"
kind: daemon
launchd_labels: ["com.apple.DesktopServicesHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DesktopServicesHelper

Copies files for the Finder and handles operations needing elevated rights, such as moving protected files, setting permissions and Trash work.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Finder file copies and moves, Trash, File permissions, iCloud files in the Finder |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about DesktopServicesHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DesktopServicesHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DesktopServicesHelper%3A%20&process=DesktopServicesHelper) |

## What it does

It takes requests over the Mach service com.apple.DesktopServicesHelper and also repairs permissions on iCloud files. PT SWARM security researchers report that it checks callers: sandboxed apps get a short list of allowed requests, and others need a private Apple entitlement.

**History.** In a thread about macOS Tahoe, an Apple engineer said timeouts were added to the Finder copy system to resolve hangs. PT SWARM reports that macOS 26.6 limited the iCloud permission repair request to callers with a new private entitlement.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DesktopServicesHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DesktopServicesPriv.framework/Resources/DesktopServicesHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Finder copies would probably fail or stop partway, as would moves, permission changes and Trash actions needing elevated rights. (inferred)

## Why it gets busy

- A Finder copy, including to network volumes and mounted disk images. ([reported](https://developer.apple.com/forums/thread/811022), not rechecked)
- A script telling the Finder to duplicate a file, which the helper opens, not the script. ([reported](https://github.com/vulnix0x4/a-better-antivirus/pull/13))

**Normal or not?** launchd as its parent is expected, even when a script asked the Finder for the copy. The file event alone does not show who asked. It has been seen running as a normal user as well as root.

## What you can do

- If Finder copies fail with an Endpoint Security product installed, test whether its file scan delays them. One developer saw copied files removed on macOS Tahoe when the reply took about 5 seconds. **Risk:** Files excluded from scanning go unchecked, even during a test. ([reported](https://developer.apple.com/forums/thread/811022), not rechecked)
- If ClearanceKit 5 tamper protection blocks a Finder app copy, temporarily add a Bundle Updaters entry for com.apple.DesktopServicesHelper, marked as an Apple platform binary. Copy again, then remove it. **Risk:** While active, the entry loosens protection for app bundles in general. ([reported](https://github.com/Ikalus1988/MisakaNet/issues/3297))
- On macOS Tahoe, update to 26.6 or later to fix CVE-2026-43783. **Risk:** Full system update; first check that your security tools support it. ([documented](https://support.apple.com/en-us/128067))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 4, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DesktopServicesHelper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.mobilesync`

**Other:** `com.apple.private.diskarbitrationd.disk_set_adoption`, `com.apple.private.system-extension.app-manager`

</details>

## launchd jobs

- `com.apple.DesktopServicesHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.DesktopServicesHelper.plist`

## Security history

- [CVE-2026-43783](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: A malicious app may be able to gain root privileges. Apple names the component DesktopServices, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [kernel: let Finder copy apps into /Applications on a macOS guest](https://github.com/tiann/iDroid/pull/3215) (GitHub, 2026-12-17): For builders of macOS guests: system calls that made Finder app copies fail, found by tracing this helper.
2. [macOS research spike: detection, attribution, response (do not merge)](https://github.com/vulnix0x4/a-better-antivirus/pull/13) (GitHub, 2026-11-21): Tests on macOS 15 and 26 that trace a Finder copy to the script that asked.
3. [DesktopServicesHelper appears to delete or unlink the source file before the ESF auth event deadline is reached](https://developer.apple.com/forums/thread/811022) (Apple Developer Forums, 2025-12): An Apple engineer on copy timeouts, SMB and how security tools should treat Finder copies. No confirmed cause.
4. [\[Intake\] On macOS with ClearanceKit 5 application tamper protection enabled, copying a ve](https://github.com/Ikalus1988/MisakaNet/issues/3297) (GitHub, 2026-10-15): A Finder app copy blocked by a security tool, with the exception used and later checks.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss DesktopServicesHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about DesktopServicesHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DesktopServicesHelper%3A%20&process=DesktopServicesHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DesktopServicesHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/desktopserviceshelper.md)
