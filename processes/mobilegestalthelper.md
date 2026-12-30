---
name: "MobileGestaltHelper"
summary: "Answers some hardware and system property queries for Apple's private MobileGestalt library, on behalf of other processes."
summary_basis: reported
path: "/usr/libexec/MobileGestaltHelper"
kind: daemon
launchd_labels: ["com.apple.mobilegestalt.xpc"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MobileGestaltHelper

Answers some hardware and system property queries for Apple's private MobileGestalt library, on behalf of other processes.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about MobileGestaltHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileGestaltHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileGestaltHelper%3A%20&process=MobileGestaltHelper) |

## What it does

launchd runs it as root with the Mach service com.apple.mobilegestalt.xpc. On this Mac, its entitlements name the Secure Enclave manager, the camera, NFC and Wi-Fi, so it probably reads properties from those parts.

**History.** The helper already existed on iOS 8, where a 2015 analysis found it running as the user mobile. No source found says when it first appeared on macOS.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileGestaltHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/MobileGestaltHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Device property queries that need it would probably fail or hang. WebKit developers report failed queries on iOS when a process cannot reach the daemon and the cache is invalid. ([inferred](https://bugs.webkit.org/show_bug.cgi?id=214965))

## What it can reach

- **Entitlements:** 16, among them protected system storage (1), credentials and keys (1), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobilegestalt.xpc`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileGestaltCache`

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.camera.iokit-user-access`, `com.apple.pearl.iokit-user-access`, `com.apple.private.hid.client.event-monitor`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.CommCenter.fine-grained`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.info`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.applesepmanager.allow`, `com.apple.private.lockdown.finegrained-get`, `com.apple.security.system-groups`, `com.apple.wifi.manager-access`

</details>

## launchd jobs

- `com.apple.mobilegestalt.xpc` (daemon), session: System (behind a feature flag): `/System/Library/LaunchDaemons/com.apple.mobilegestalt.xpc.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[iOS\] Issue a temporary extension to the MobileGestalt daemon when the MobileGestalt cache is invalid](https://bugs.webkit.org/show_bug.cgi?id=214965) (WebKit Bugzilla, 2020-07-30): Explains what fails on iOS when a sandboxed process cannot reach the daemon.
2. [Guess-Talt: Reversing iOS's system property provider](https://newosxbook.com/articles/guesstalt.html) (newosxbook.com, 2015-05-23): Shows how the library, its cache and this helper interacted on iOS 8.
3. [Is there a way to use libMobileGestalt.tbd in an Apple-approved manner?](https://developer.apple.com/forums/thread/793602) (Apple Developer Forums, 2025-07): An Apple engineer explains that the library behind this helper is not an API for developers.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss MobileGestaltHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about MobileGestaltHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileGestaltHelper%3A%20&process=MobileGestaltHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileGestaltHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mobilegestalthelper.md)
