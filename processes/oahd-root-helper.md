---
name: "oahd-root-helper"
summary: "Root helper for Rosetta, which runs Intel apps on Macs with Apple silicon, working alongside the main daemon, oahd."
summary_basis: reported
path: "/usr/libexec/rosetta/oahd-root-helper"
kind: daemon
launchd_labels: ["com.apple.oahd-root-helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# oahd-root-helper

Root helper for Rosetta, which runs Intel apps on Macs with Apple silicon, working alongside the main daemon, oahd.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/oahd-root-helper)

## Is oahd-root-helper a virus?

The genuine oahd-root-helper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.oahd-root-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/rosetta/oahd-root-helper`.

## Can I disable oahd-root-helper?

- Hexnode's Rosetta install script does not find Rosetta if this job is missing from the launchctl list. ([hexnode.com](https://www.hexnode.com/mobile-device-management/help/script-to-install-rosetta-2-on-mac-devices-with-apple-silicon/), reported)

## What does oahd-root-helper do?

launchd runs it as root under the job com.apple.oahd-root-helper; Howard Oakley of The Eclectic Light Company describes a launch daemon and a root helper that together provide oahd. No source found says which privileged tasks it does, and it is a different program from oahd-helper, which creates the translated code files.

**Starts.** On demand.

**Connected with.** Rosetta, Intel apps on Macs with Apple silicon.

**History.** A January 2021 article already describes a root helper for oahd. Apple says Rosetta stays available through macOS 27 and from macOS 28 will support only certain older games.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.oahd-root-helper`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.sandbox.profile`

</details>

## Files

- `/var/db/oah`: Rosetta's protected cache of translated code, owned by the \_oahd account. The source does not say that this helper writes there. ([source](https://cloud.google.com/blog/topics/threat-intelligence/rosetta2-artifacts-macos-intrusions/))

## launchd jobs

- `com.apple.oahd-root-helper` (daemon): `/System/Library/LaunchDaemons/com.apple.oahd-root-helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Explainer: Rosetta 2](https://eclecticlight.co/2022/12/10/explainer-rosetta-2/) (The Eclectic Light Company, 2022-12-10): Shows log messages for cached and new translations, and where Rosetta's parts are stored.
2. [Rosetta 2 artifacts in macOS intrusions](https://cloud.google.com/blog/topics/threat-intelligence/rosetta2-artifacts-macos-intrusions/) (Google Cloud Threat Intelligence, 2025-03-03): How defenders can find past Intel program runs from Rosetta cache files and FSEvents.
3. [Apple Platform Security: Rosetta 2 on a Mac with Apple silicon](https://support.apple.com/guide/security/secebb113be1/web) (Apple Support, 2021-02-18): Apple on how translated code is signed, stored and kept from other processes.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about oahd-root-helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=oahd-root-helper%3A%20&process=oahd-root-helper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22oahd-root-helper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
