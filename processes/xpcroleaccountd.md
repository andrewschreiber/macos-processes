---
name: "xpcroleaccountd"
summary: "Copies certain Apple-signed XPC services (helper programs) into a protected system folder and verifies them to run under a role account."
summary_basis: reported
path: "/usr/libexec/xpcroleaccountd"
kind: daemon
launchd_labels: ["com.apple.xpc.roleaccountd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# xpcroleaccountd

Copies certain Apple-signed XPC services (helper programs) into a protected system folder and verifies them to run under a role account.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/xpcroleaccountd)

## Why it gets busy

- First launch of a role account XPC service from an untrusted path. ([jhftss.github.io](https://jhftss.github.io/CVE-2023-42942-xpcroleaccountd-Root-Privilege-Escalation), reported)

## Is xpcroleaccountd a virus?

The genuine xpcroleaccountd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.xpc.roleaccountd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/xpcroleaccountd`.

## Can I disable xpcroleaccountd?

- Apple XPC services that need staging would probably fail to launch. (inferred)

## What does xpcroleaccountd do?

A security researcher found that services declaring a role account in their Info.plist launch directly if at a trusted system path or already staged; others must be signed by Apple and carry a specific entitlement, or the daemon returns an error and they do not launch. The daemon itself runs as root.

**Starts.** On demand.

**Connected with.** macOS software update, Xcode.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 6, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.xpc.roleaccountd`.

<details><summary>All 6 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.RoleAccountStaging`

**Other**

- `com.apple.private.xpc.launchd.ios-system-session`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `platform-application`
- `seatbelt-profiles`

</details>

## Files

- `/private/var/db/com.apple.xpc.roleaccountd.staging`: SIP-protected staging folder for copied XPC service bundles. ([source](https://jhftss.github.io/CVE-2023-42942-xpcroleaccountd-Root-Privilege-Escalation))

## launchd jobs

- `com.apple.xpc.roleaccountd` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.xpc.roleaccountd.plist`

## Security history

- [CVE-2023-42942](https://support.apple.com/en-ng/109051), fixed in macOS Sonoma 14.1: A malicious app may be able to gain root privileges. Apple names the component libxpc, not this process.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about xpcroleaccountd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xpcroleaccountd%3A%20&process=xpcroleaccountd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xpcroleaccountd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
