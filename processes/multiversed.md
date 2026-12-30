---
name: "multiversed"
summary: "Daemon a third-party reference links to the T2 chip in Intel Macs; its exact job, especially on Apple silicon, is undocumented publicly."
summary_basis: reported
path: "/usr/libexec/multiversed"
kind: daemon
launchd_labels: ["com.apple.multiversed"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# multiversed

Daemon a third-party reference links to the T2 chip in Intel Macs; its exact job, especially on Apple silicon, is undocumented publicly.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/multiversed)

## Is multiversed a virus?

The genuine multiversed is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.multiversed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/multiversed`.

## What does multiversed do?

launchd keeps it running as root, with no Mach services registered, and it links Apple's MultiverseSupport framework. Its entitlements show possible access, not actual use: the keystore, user session creation and loading, the Secure Enclave manager, the SMC and power management properties.

**Starts.** Restarted under conditions.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 7 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.device`

**Kernel and hardware**

- `com.apple.private.iokit.rootdomain-set-property`

**Other**

- `allow-softwareupdated`
- `com.apple.mkb.usersession.create`
- `com.apple.mkb.usersession.load`
- `com.apple.private.applesepmanager.allow`
- `com.apple.private.applesmc.user-access`

</details>

## Files

- `/System/Library/MultiversePlugins`: A third-party reference lists this folder next to the daemon, but not what it holds or whether macOS 27 still has it. ([source](https://raw.githubusercontent.com/mroi/apple-internals/main/internals.tsv))

## launchd jobs

- `com.apple.multiversed` (daemon): `/System/Library/LaunchDaemons/com.apple.multiversed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about multiversed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=multiversed%3A%20&process=multiversed) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22multiversed%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
