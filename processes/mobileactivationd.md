---
name: "mobileactivationd"
summary: "Handles device activation and obtains the User Identity Certificate (UCRT) from Apple, which automated device enrollment and Activation Lock rely on."
summary_basis: reported
path: "/usr/libexec/mobileactivationd"
kind: daemon
launchd_labels: ["com.apple.mobileactivationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mobileactivationd

Handles device activation and obtains the User Identity Certificate (UCRT) from Apple, which automated device enrollment and Activation Lock rely on.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Mac activation during setup, Activation Lock (Find My Mac), Automated Device Enrollment (MDM), Startup security policy on Apple silicon |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mobileactivationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobileactivationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobileactivationd%3A%20&process=mobileactivationd) |

## What it does

Published logs show it answering an mdmclient request about enrollment state, and one researcher found that teslad, the enrollment configuration daemon, requests the UCRT through its code. Apple's security guide, which does not name this daemon, says the certificate carries policy constraints enforced when an Apple silicon Mac validates its LocalPolicy (startup security policy).

**History.** The UCRT task was already present in macOS Catalina, where a 2020 article describes enrollment failures first reported to Apple in October 2019.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobileactivationd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mobileactivationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.2 to 2.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Automated device enrollment can fail. Without a UCRT, the profiles command reported "The cloud configuration server is unavailable" (error 34006) on macOS Catalina. ([reported](https://nwstrauss.com/posts/2020-08-11-mitigating-mac-enrollment-failures/))
- Apps that depend on Apple's DeviceCheck may not get a token; users linked this to Codex desktop app failures, but no root cause was confirmed. ([reported](https://github.com/openai/codex/issues/54923))
- Probably activation of a newly erased Mac. (inferred)

**Supported way to turn it off.** No known switch for the daemon. To remove Activation Lock only: System Settings \> your name \> iCloud \> See All \> Find My Mac \> turn off. This also removes Find My protection for a lost Mac.

## Why it gets busy

- The UCRT OOB background task runs when the system's activity scheduler decides, which can hold it back on a hot Mac (seen on macOS Catalina). ([reported](https://nwstrauss.com/posts/2020-08-11-mitigating-mac-enrollment-failures/))
- The UCRT is unavailable: one user counted 1,008 identical errors in three hours while DeviceCheck tokens failed in the Codex app. ([reported](https://github.com/openai/codex/issues/54923))

**Normal or not?** In a published log of a working Mac, "Performing UCRT OOB." is followed seconds later by "Successfully performed UCRT OOB." Repeated "UCRT is unavailable" errors (MobileActivation.ErrorDomain Code=-4) mean it could not supply the certificate.

## What you can do

- If activation or enrollment fails on a filtered network, check that the Mac can reach albert.apple.com on TCP port 443. **Risk:** Low, but your network admin should approve any firewall or proxy change. ([inferred](https://support.apple.com/en-am/101555))
- If a macOS 27 VM fails MDM enrollment with a MobileActivation "Failed to create reference key" error, update it to macOS 27.3 or later. **Risk:** Normal system update; snapshot or copy the VM first. ([reported](https://derflounder.wordpress.com/2026/12/16/enrolling-macos-golden-gate-virtual-machines-with-mdm-servers-now-works-as-of-27-3-0/))
- If enrollment fails with "UCRT is unavailable" right after a reinstall (reported on macOS Catalina), let the Mac cool down, then run: sudo profiles renew -type enrollment **Risk:** Restarts enrollment if the Mac is assigned to an organization; does not itself request a UCRT. ([reported](https://nwstrauss.com/posts/2020-08-11-mitigating-mac-enrollment-failures/))

## What it can reach

- **Entitlements:** 25, among them protected system storage (5), security controls (1), credentials and keys (4), kernel and hardware (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobileactivationd`.
- **Network:** Probably connects to albert.apple.com on TCP port 443, which Apple lists for macOS device activation, with proxy support, without naming the process.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.restricted-nvram-variables`, `com.apple.rootless.volume.Preboot`, `com.apple.rootless.volume.Recovery`, `com.apple.rootless.volume.iSCHardware`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.system-keychain`

**Kernel and hardware:** `com.apple.private.iokit.batterydateoffirstuse`, `com.apple.private.iokit.system-nvram-allow`

**Network and iCloud:** `com.apple.icloud.findmydeviced.access`, `com.apple.security.network.client`

**Other:** `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.spi`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.RemoteServiceDiscovery.allow-sandbox`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.bootability`, `com.apple.private.mobileinboxupdater.xpc`, `com.apple.private.vfs.allow-low-space-writes`, `com.apple.security.attestation.access`, `com.apple.timed`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.mobileactivationd` (daemon): `/System/Library/LaunchDaemons/com.apple.mobileactivationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[macOS\]\[26.1013.40934\] Your dot missing and workspace settings blocked; DeviceCheck fails with UCRT unavailable](https://github.com/openai/codex/issues/54923) (github.com, 2026-10-17): Logs from several macOS 27 users with the UCRT error. Closed without a confirmed system fix.
2. [Enrolling macOS Golden Gate 27.0.0 virtual machines with MDM servers does not work correctly](https://derflounder.wordpress.com/2026/09/15/enrolling-macos-golden-gate-27-0-0-virtual-machines-with-mdm-servers-does-not-work-correctly/) (derflounder.wordpress.com, 2026-09-15): Compares logs from a failing macOS 27.0 VM and a working 26.6.2 VM; names MobileActivation, not the daemon.
3. [\[macOS M1\]\[26.1002.52244\] New-chat composer blocked by DeviceCheck failure; existing chats still work](https://github.com/openai/codex/issues/52001) (github.com, 2026-10-08): Shows the same error on macOS 15.7.4 and 27.3. One user still had it after upgrading to 27.3.
4. [Mitigating Mac Enrollment Failures](https://nwstrauss.com/posts/2020-08-11-mitigating-mac-enrollment-failures/) (nwstrauss.com, 2020-08-11): Logs showing how a hot Mac delays the UCRT task and breaks enrollment, with a retry script.
5. [Apple Silicon and Virtual Machines: Custom Serials, DEP Enrolment and the Secure Enclave](https://khronokernel.com/macos/2023/08/18/AS-VM-SERIAL.html) (khronokernel.com, 2023-08-18): Follows the UCRT request between processes and explains why it fails in a VM.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss mobileactivationd

Seen it use too much CPU, or know what is missing here? [Open an issue about mobileactivationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobileactivationd%3A%20&process=mobileactivationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobileactivationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mobileactivationd.md)
