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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | macOS software update, Xcode |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about xpcroleaccountd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xpcroleaccountd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xpcroleaccountd%3A%20&process=xpcroleaccountd) |

## What it does

A security researcher found that services declaring a role account in their Info.plist launch directly if at a trusted system path or already staged; others must be signed by Apple and carry a specific entitlement, or the daemon returns an error and they do not launch. The daemon itself runs as root.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xpc.roleaccountd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/xpcroleaccountd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple XPC services that need staging would probably fail to launch. (inferred)

## Why it gets busy

- First launch of a role account XPC service from an untrusted path. ([reported](https://jhftss.github.io/CVE-2023-42942-xpcroleaccountd-Root-Privilege-Escalation))

## What it can reach

- **Entitlements:** 6, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.xpc.roleaccountd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.RoleAccountStaging`

**Other:** `com.apple.private.xpc.launchd.ios-system-session`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `/private/var/db/com.apple.xpc.roleaccountd.staging`: SIP-protected staging folder for copied XPC service bundles. ([source](https://jhftss.github.io/CVE-2023-42942-xpcroleaccountd-Root-Privilege-Escalation))

## launchd jobs

- `com.apple.xpc.roleaccountd` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.xpc.roleaccountd.plist`

## Security history

- [CVE-2023-42942](https://support.apple.com/en-ng/109051), fixed in macOS Sonoma 14.1: A malicious app may be able to gain root privileges. Apple names the component libxpc, not this process.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss xpcroleaccountd

Seen it use too much CPU, or know what is missing here? [Open an issue about xpcroleaccountd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=xpcroleaccountd%3A%20&process=xpcroleaccountd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22xpcroleaccountd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xpcroleaccountd.md)
