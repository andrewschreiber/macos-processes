---
name: "watchdogd"
summary: "Checks that macOS stays responsive. If the system hangs, it tries corrective action and may force a kernel panic to restart."
summary_basis: documented
path: "/usr/libexec/watchdogd"
kind: daemon
launchd_labels: ["com.apple.watchdogd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: bare-metal-only
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# watchdogd

Checks that macOS stays responsive. If the system hangs, it tries corrective action and may force a kernel panic to restart.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Unexpected restarts, Kernel panic reports, Panic text "userspace watchdog timeout", Panic text "no checkins from watchdogd" |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs only, not VMs: it starts for the driver IOWatchdog, which our VMs did not have (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about watchdogd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22watchdogd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=watchdogd%3A%20&process=watchdogd) |

## What it does

It works with the Watchdog KEXT, and an Apple engineer explains that certain critical daemons must check in regularly to prove user space responds. If check-ins stop, the panic clears the hang, collects diagnostic data and names the silent daemon, such as WindowServer, logd or watchdogd itself.

**History.** A November 2013 man page already describes watchdogd as triggering a reboot when the kernel or user space is stuck. The current one, dated November 2018, adds corrective action before a possible panic.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.watchdogd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/watchdogd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- macOS probably loses some or all automatic recovery from hangs, so it could stay stuck. (inferred)
- In macOS guests on Apple's Virtualization framework, one developer saw watchdogd exit by itself. Its log said it detected a virtual machine and found no watchdog KEXT. ([reported](https://gist.github.com/steven-michaud/16cff5628850799e428a2f2c56029677))

## Why it gets busy

**Normal or not?** It runs all the time because launchd keeps it alive. Its name in a panic report does not make it the culprit: Apple's engineer says such panics come from a disruption in user space, not a specific kernel problem.

## What you can do

- In the first line of the panic report, find the name after "no checkins from" or "no successful checkins from" and investigate that daemon first. **Risk:** None, read-only. Apple's engineer says the name watchdogd itself is not much of a hint. ([documented](https://developer.apple.com/forums/thread/774722))
- If panics come during heavy network transfers, see whether limiting bandwidth with Apple's Network Link Conditioner stops them, as an Apple engineer suggested in one WindowServer case. **Risk:** Slower network while the limit is on. A test, not a fix. ([documented](https://developer.apple.com/forums/thread/774651))
- If the panic names logd during long, heavy disk writes, check the software doing them. One developer traced it to sustained writes into a large cloned APFS file. **Risk:** Pausing that software interrupts its work. Based on one developer's case. ([reported](https://developer.apple.com/forums/thread/837820))
- Report repeated panics to Apple with Feedback Assistant and attach the panic report. Apple's engineer says all panics are by definition bugs. **Risk:** The report can contain details about your Mac and its software. No guaranteed fix. ([documented](https://developer.apple.com/forums/thread/774651))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceEndpointSecurityClient`, all files (Full Disk Access).
- **Entitlements:** 24, among them private user data (1), protected system storage (1), security controls (4), credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.unblock`, `com.apple.watchdogd.optin.registration`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.spindump`

**Security controls:** `com.apple.developer.endpoint-security.client`, `com.apple.private.endpoint-security.client`, `com.apple.private.endpoint-security.default-muter`, `com.apple.private.endpoint-security.embeddedclient`

**Credentials and keys:** `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.diagnosticpipeline.request`, `com.apple.frontboard.launchapplications`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.apfs.key_migration`, `com.apple.private.iowatchdog.user-access`, `com.apple.private.power.notifications`, `com.apple.private.security.waitquiet-panics`, `com.apple.private.stackshot`, `com.apple.private.unblock`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.private.xpc.launchd.system-job-bootstrap`, `com.apple.security.system-groups`, `com.apple.springboard.remote-alert`, `com.apple.tailspin.dump-output`, `com.apple.usernotifications.usernotificationservice`

</details>

## launchd jobs

- `com.apple.watchdogd` (daemon): `/System/Library/LaunchDaemons/com.apple.watchdogd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Kernel panic related to Watchdog in custom virtual file system](https://developer.apple.com/forums/thread/774722) (Apple Developer Forums, 2025-02): An Apple engineer on why the kernel backtrace rarely helps and how to narrow down the cause.
2. [macOS 27.0/27.0.1: nstat\_idle\_check vs. flow-divert UDP socket close lock-order deadlock causes configd watchdog panic](https://developer.apple.com/forums/thread/853261) (Apple Developer Forums, 2026-10): Analysis of a watchdog panic naming configd on macOS 27; cause not confirmed by Apple.
3. [Custom Boot Objects in Virtualization Framework macOS Guest VMs](https://gist.github.com/steven-michaud/16cff5628850799e428a2f2c56029677) (GitHub Gist): For VM builders: log lines showing why watchdogd does not stay loaded in a macOS guest.
4. [SIGSTOP logd causes panic?](https://developer.apple.com/forums/thread/837820) (Apple Developer Forums, 2026-07): Apple confirms that a stalled logd leads to a panic. A developer ties it to heavy APFS clone writes.
5. [Odd memory usage in user space application causing kernel panics](https://developer.apple.com/forums/thread/774651) (Apple Developer Forums, 2025-02): An Apple engineer on why the kernel panics on purpose when WindowServer stops checking in.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss watchdogd

Seen it use too much CPU, or know what is missing here? [Open an issue about watchdogd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=watchdogd%3A%20&process=watchdogd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22watchdogd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/watchdogd.md)
