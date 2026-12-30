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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about multiversed](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22multiversed%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=multiversed%3A%20&process=multiversed) |

## What it does

launchd keeps it running as root, with no Mach services registered, and it links Apple's MultiverseSupport framework. Its entitlements show possible access, not actual use: the keystore, user session creation and loading, the Secure Enclave manager, the SMC and power management properties.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.multiversed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/multiversed`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7, among them credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.device`

**Kernel and hardware:** `com.apple.private.iokit.rootdomain-set-property`

**Other:** `allow-softwareupdated`, `com.apple.mkb.usersession.create`, `com.apple.mkb.usersession.load`, `com.apple.private.applesepmanager.allow`, `com.apple.private.applesmc.user-access`

</details>

## Files

- `/System/Library/MultiversePlugins`: A third-party reference lists this folder next to the daemon, but not what it holds or whether macOS 27 still has it. ([source](https://raw.githubusercontent.com/mroi/apple-internals/main/internals.tsv))

## launchd jobs

- `com.apple.multiversed` (daemon): `/System/Library/LaunchDaemons/com.apple.multiversed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss multiversed

Seen it use too much CPU, or know what is missing here? [Open an issue about multiversed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=multiversed%3A%20&process=multiversed) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22multiversed%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/multiversed.md)
