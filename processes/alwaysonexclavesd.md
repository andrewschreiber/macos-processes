---
name: "alwaysonexclavesd"
summary: "Provides hosts for AlwaysOnExclaves, per its man page. Exclaves are runtimes Apple keeps separate from the rest of the system."
summary_basis: documented
path: "/usr/libexec/alwaysonexclavesd"
kind: daemon
launchd_labels: ["com.apple.alwaysonexclavesd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# alwaysonexclavesd

Provides hosts for AlwaysOnExclaves, per its man page. Exclaves are runtimes Apple keeps separate from the rest of the system.

macOS 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/alwaysonexclavesd)

## Is alwaysonexclavesd a virus?

The genuine alwaysonexclavesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.alwaysonexclavesd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/alwaysonexclavesd`.

## Can I disable alwaysonexclavesd?

- Any conclave it hosts would probably stop too: Apple says the kernel asks for a conclave's ExclaveKit address spaces to be torn down when its daemon terminates. The affected features are not known. ([security.apple.com](https://security.apple.com/blog/secure-exclaves/), inferred)

## What does alwaysonexclavesd do?

This root daemon, kept alive by launchd, offers the Mach service com.apple.alwaysonexclaves, and its conclave-host entitlement suggests it is the normal macOS side of one or more conclaves: isolated address spaces (ExclaveKits) grouped with a Darwin daemon. Its man page does not say which exclaves it hosts or which features use them, and says users should not launch it manually.

**Starts.** Restarted under conditions.

**History.** Its man page is dated December 18, 2024; the first macOS version to include it is not known.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.alwaysonexclaves`.

<details><summary>All 4 entitlements</summary>

**Other**

- `com.apple.private.exclaves.conclave-host`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.security.exception.shared-preference.read-write`
- `platform-application`

</details>

## launchd jobs

- `com.apple.alwaysonexclavesd` (daemon): `/System/Library/LaunchDaemons/com.apple.alwaysonexclavesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Secure Exclaves](https://security.apple.com/blog/secure-exclaves/) (security.apple.com, 2026-11): Apple's background on exclaves, conclaves and their daemons; does not name this process.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about alwaysonexclavesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=alwaysonexclavesd%3A%20&process=alwaysonexclavesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22alwaysonexclavesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
