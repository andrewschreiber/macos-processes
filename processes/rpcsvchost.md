---
name: "rpcsvchost"
summary: "Hosts DCE/RPC services, the remote procedure calls that Windows networking uses, loading each as a plugin."
summary_basis: documented
path: "/usr/libexec/rpcsvchost"
kind: daemon
launchd_labels: ["com.apple.msrpc.echosvc","com.apple.msrpc.lsarpc","com.apple.msrpc.mdssvc","com.apple.msrpc.netlogon","com.apple.msrpc.srvsvc","com.apple.msrpc.wkssvc"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# rpcsvchost

Hosts DCE/RPC services, the remote procedure calls that Windows networking uses, loading each as a plugin.

| | |
|---|---|
| Kind | daemon |
| Runs as | root, nobody |
| Starts | On demand |
| Connected with | SMB file sharing, Active Directory domain membership, Spotlight search over SMB |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about rpcsvchost](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpcsvchost%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpcsvchost%3A%20&process=rpcsvchost) |

## What it does

launchd has six separate jobs for it, so more than one copy can be present: wkssvc runs as nobody, and echosvc, lsarpc, mdssvc, netlogon and srvsvc run as root. Cisco Talos says that mdssvc is specific to Apple and implements Spotlight search.

**History.** The man page says it first appeared in Mac OS 10.7.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.rpcsvchost"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/rpcsvchost`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

**`launchctl disable`** (`com.apple.msrpc.mdssvc`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Active Directory operations on a domain-joined Mac would probably fail. ([inferred](https://blog.talosintelligence.com/weaknesses-mac-os-vmware-msrpc/))
- Spotlight searches that other computers send to this Mac over SMB would probably fail. ([inferred](https://blog.talosintelligence.com/weaknesses-mac-os-vmware-msrpc/))

## Why it gets busy

- TeamViewer was installed: one user traced heavy CPU use to it, and uninstalling it ended the problem (2021 or earlier). ([reported](https://appuals.com/what-is-rpcsvchost-and-why-is-it-running-on-my-mac/))
- Trusteer Rapport, a banking security app, was installed: some users reported very high CPU use (2021 or earlier). ([reported](https://appuals.com/what-is-rpcsvchost-and-why-is-it-running-on-my-mac/))
- Cause unknown: one writer saw about 150% CPU and 5 GB of memory after installing macOS 27.0.1, and said a third-party app could be the cause. ([reported](https://osxdaily.com/2026/10/10/fix-rpcsvchost-process-using-excess-ram-cpu-on-macos/))

## What you can do

- If its memory or CPU use keeps growing, quit it in Activity Monitor; the writer who did this says it relaunches by itself. **Risk:** Requests in progress from other computers or domain services may fail. The problem can return if an app causes it. ([reported](https://osxdaily.com/2026/10/10/fix-rpcsvchost-process-using-excess-ram-cpu-on-macos/))
- If TeamViewer is installed, uninstall it and see if CPU use drops, which worked for one user. **Risk:** You lose TeamViewer remote access; do not do this on a Mac you can only reach that way. ([reported](https://appuals.com/what-is-rpcsvchost-and-why-is-it-running-on-my-mac/))

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `ncacn_np`, `ncalrpc`.
- **Network:** It opens local UNIX sockets for its services. Cisco Talos says they are not directly exposed to the network but can be reached through SMB, with authentication required by default.

## Files

- `/usr/lib/rpcsvc`: System folder with the service plugins it loads, not user data. ([source](https://blog.talosintelligence.com/weaknesses-mac-os-vmware-msrpc/))

## launchd jobs

- `com.apple.msrpc.echosvc` (daemon): `/System/Library/LaunchDaemons/com.apple.msrpc.echosvc.plist`
- `com.apple.msrpc.lsarpc` (daemon): `/System/Library/LaunchDaemons/com.apple.msrpc.lsarpc.plist`
- `com.apple.msrpc.mdssvc` (daemon): `/System/Library/LaunchDaemons/com.apple.msrpc.mdssvc.plist`
- `com.apple.msrpc.netlogon` (daemon): `/System/Library/LaunchDaemons/com.apple.msrpc.netlogon.plist`
- `com.apple.msrpc.srvsvc` (daemon): `/System/Library/LaunchDaemons/com.apple.msrpc.srvsvc.plist`
- `com.apple.msrpc.wkssvc` (daemon): `/System/Library/LaunchDaemons/com.apple.msrpc.wkssvc.plist`

## Security history

- [CVE-2023-27953](https://support.apple.com/120945), fixed in macOS Ventura 13.3: A remote user may be able to cause unexpected system termination or corrupt kernel memory. Apple names the component dcerpc, not this process.
- [CVE-2023-27958](https://support.apple.com/120945), fixed in macOS Ventura 13.3: A remote user may be able to cause unexpected system termination or corrupt kernel memory. Apple names the component dcerpc, not this process.
- [CVE-2023-27934](https://support.apple.com/120945), fixed in macOS Ventura 13.3: A remote attacker may be able to cause unexpected app termination or arbitrary code execution. Apple names the component dcerpc, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Fix rpcsvchost Process Using Excess RAM & CPU on MacOS](https://osxdaily.com/2026/10/10/fix-rpcsvchost-process-using-excess-ram-cpu-on-macos/) (OS X Daily, 2026-10-10): Recent report of runaway memory and CPU use on macOS 27.0.1, with a workaround.
2. [TALOS-2022-1688](https://www.talosintelligence.com/vulnerability_reports/TALOS-2022-1688) (Cisco Talos, 2023-07-13): Technical report on CVE-2023-27953, with the disclosure timeline and link to mdssvc.
3. [Weaknesses in macOS and VMware MSRPC implementations](https://blog.talosintelligence.com/weaknesses-mac-os-vmware-msrpc/) (Cisco Talos, 2023-07-13): How macOS hosts RPC services, how they are reached, and which flaws Talos found.
4. [What is 'rpcsvchost' and Why is it running on my Mac?](https://appuals.com/what-is-rpcsvchost-and-why-is-it-running-on-my-mac/) (Appuals, 2021-07-22): Older user reports that tie high CPU use to TeamViewer and Trusteer Rapport.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem

## Discuss rpcsvchost

Seen it use too much CPU, or know what is missing here? [Open an issue about rpcsvchost](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpcsvchost%3A%20&process=rpcsvchost) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpcsvchost%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/rpcsvchost.md)
