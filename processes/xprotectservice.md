---
name: "XprotectService"
summary: "Scans apps and other code for known malware with Apple's XProtect YARA rules and reports to syspolicyd during Gatekeeper checks."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/XprotectFramework.framework/Versions/A/XPCServices/XprotectService.xpc/Contents/MacOS/XprotectService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# XprotectService

Scans apps and other code for known malware with Apple's XProtect YARA rules and reports to syspolicyd during Gatekeeper checks.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | XProtect, Gatekeeper, First launch of an app, Privacy & Security settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about XprotectService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XprotectService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XprotectService%3A%20&process=XprotectService) |

## What it does

This on-demand XPC service in Apple's private XprotectFramework links the yara framework and is separate from XProtect Remediator, which runs scheduled background scans. Ventura and Sequoia logs show it running a "direct malware and dylib scan" on launched code, with syspolicyd then logging the results.

**History.** Before Catalina, which widened the checks, XProtect ran only in Gatekeeper first-run checks. Sequoia moved the scan rules to /var/protected/xprotect. In tests, Tahoe 26.0 skipped the reported XProtect scan when a notarized app first ran in quarantine.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.XprotectFramework.AnalysisService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/XprotectFramework.framework/Versions/A/XPCServices/XprotectService.xpc/Contents/MacOS/XprotectService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the on-demand XProtect malware check at app launch, including the results syspolicyd uses for Gatekeeper. ([inferred](https://eclecticlight.co/2025/05/04/last-week-on-my-mac-checking-code-can-take-longer-now/))

## Why it gets busy

- An app is launched for the first time or has changed on disk since the last check. ([documented](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web))
- Apple has updated the XProtect signatures, so apps are rechecked. ([documented](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web))
- The rule set has grown: one comparison found 147 KB of rules in a Ventura test and 947 KB in a Sequoia test, with a longer scan in Sequoia. ([reported](https://eclecticlight.co/2025/05/04/last-week-on-my-mac-checking-code-can-take-longer-now/))
- Large third-party apps such as Office or Teams are updating. A reader reported CPU spikes that slowed the system for a while. ([reported](https://macreports.com/xprotectservice-high-cpu-usage-what-is-it-can-you-disable-it/))

**Normal or not?** Expect activity around a first launch, an app update or a signature update. In one Sequoia 15.7 test, scanning a quarantined app took 5.33 seconds and a translocated app 0.15 seconds.

## What you can do

- If a large app opens slowly, launch it early in each session so the security checks finish before you need it. **Risk:** Low; it only moves the delay. The source describes slow launches in general, not this process. ([reported](https://eclecticlight.co/2025/04/30/why-some-apps-sometimes-launch-extremely-slowly/))
- For developers whose app hangs running AppleScript on a background thread: run a trivial NSAppleScript on the main thread at app start. **Risk:** Needs a code change and testing. An Apple engineer offered it as a possible workaround for an XprotectFramework bug, not a fix for this service. ([reported](https://developer.apple.com/forums/thread/810258))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 4, among them private user data (1), security controls (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Security controls:** `com.apple.private.endpoint-security.submit.xp`, `com.apple.private.xprotect`

**Other:** `com.apple.private.security.signal-exempt`

</details>

## Files

- `/var/protected/xprotect/XProtect.bundle`: The XProtect data used for scans since Sequoia. A com.apple.xprotect log entry shows the path of its XProtect.yara file. ([source](https://eclecticlight.co/2026/08/20/how-xprotect-is-updated/))
- `/Library/Apple/System/Library/CoreServices/XProtect.bundle`: The original XProtect data location, updated by softwareupdated. ([source](https://eclecticlight.co/2026/08/20/how-xprotect-is-updated/))

## Management profile keys

- `com.apple.systempolicy.control: EnableXProtectMalwareUpload`: If false, Gatekeeper does not prompt the user to upload blocked malware to Apple; scanning stays on. Listed for macOS 15 and later. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/systempolicycontrol.json))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [XProtect makes app hang when running an AppleScript](https://developer.apple.com/forums/thread/810258) (Apple Developer Forums, 2025-12): An Apple engineer explains an XprotectFramework hang and suggests a developer workaround.
2. [How XProtect is updated](https://eclecticlight.co/2026/08/20/how-xprotect-is-updated/) (The Eclectic Light Company, 2026-08-20): Explains the two rule copies, how each is updated, and why versions can differ.
3. [Can you disable Gatekeeper and XProtect?](https://eclecticlight.co/2026/08/06/can-you-disable-gatekeeper-and-xprotect/) (The Eclectic Light Company, 2026-08-06): Tahoe 26.6 tests show what spctl and profiles still change.
4. [Is Tahoe quicker to launch apps first time?](https://eclecticlight.co/2025/10/13/is-tahoe-quicker-to-launch-apps-first-time/) (The Eclectic Light Company, 2025-10-13): Compares first-launch scans in Sequoia 15.7 and Tahoe 26.0, with log messages for skipped scans.
5. [Last Week on My Mac: Checking code can take longer now](https://eclecticlight.co/2025/05/04/last-week-on-my-mac-checking-code-can-take-longer-now/) (The Eclectic Light Company, 2025-05-04): Timed log extracts show this service in Ventura and Sequoia.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss XprotectService

Seen it use too much CPU, or know what is missing here? [Open an issue about XprotectService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XprotectService%3A%20&process=XprotectService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XprotectService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xprotectservice.md)
