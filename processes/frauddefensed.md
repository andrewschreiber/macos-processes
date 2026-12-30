---
name: "frauddefensed"
summary: "Probably checks incoming messages for spam and fraud, looks up senders, and sends junk reports to Apple. Undocumented by Apple."
summary_basis: inferred
path: "/usr/libexec/frauddefensed"
kind: agent
launchd_labels: ["com.apple.frauddefensed"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# frauddefensed

Probably checks incoming messages for spam and fraud, looks up senders, and sends junk reports to Apple. Undocumented by Apple.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Messages, Spam filtering in Messages, Reporting junk messages |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about frauddefensed](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22frauddefensed%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=frauddefensed%3A%20&process=frauddefensed) |

## What it does

This launchd agent runs as the logged-in user, offers a Mach service, and has binary strings, published in a sandbox report, that name com.apple.messages and settings for iMessage, SMS and RCS. Its code belongs to an Apple project called TrustKit, unrelated to the open source certificate pinning library of that name.

**History.** A reply in an Apple Community thread says it was new with macOS Tahoe (macOS 26); Apple has not confirmed this.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.frauddefensed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/frauddefensed`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably spam detection in Messages and sending junk reports; no source has tested this. (inferred)

**Supported way to turn it off.** Messages \> Filter button at the top of the sidebar \> Manage Filtering \> "Filter spam". Apple documents this switch for Messages, but no source confirms that it stops this process.

## Why it gets busy

- One user saw over 90% CPU for about 20 minutes on a MacBook Pro; no cause was found. ([reported](https://web.archive.org/web/20261120130001/https://discussions.apple.com/thread/256165324), not rechecked)
- Probably when a background task, named in the binary's strings, updates its local cache of spam signatures from CloudKit. ([inferred](https://hybrid-analysis.com/sample/f55cc1632bc5d912429de803a9a2810afad0d4e9c544772579dbc58a99ec88de/696b9a92db484dacf709fdb2))
- Probably when it runs its spam model or compares a message with its signatures. ([inferred](https://hybrid-analysis.com/sample/f55cc1632bc5d912429de803a9a2810afad0d4e9c544772579dbc58a99ec88de/696b9a92db484dacf709fdb2))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 24, among them private user data (1), protected system storage (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.frauddefensed`.
- **Network:** It has the network client and iCloud services entitlements. Binary strings point to fetching spam signatures from CloudKit, looking up senders through CipherML, and uploading junk, not junk and unknown reports. The host names are not known.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.security.network.client`

**Other:** `com.apple.aned.private.ANEAccess.allow`, `com.apple.aned.private.allow`, `com.apple.application-identifier`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.ciphermld.allow`, `com.apple.private.security.daemon-container`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.trustkit.frauddefensed`

</details>

## Files

- `TrustKit_Signatures_v4.sqlite`: Local cache of spam signatures, with a CKSignatures table. The name comes from binary strings; the full folder path is not known. ([source](https://hybrid-analysis.com/sample/f55cc1632bc5d912429de803a9a2810afad0d4e9c544772579dbc58a99ec88de/696b9a92db484dacf709fdb2))

## launchd jobs

- `com.apple.frauddefensed` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.frauddefensed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Viewing online file analysis results for 'frauddefensed'](https://hybrid-analysis.com/sample/f55cc1632bc5d912429de803a9a2810afad0d4e9c544772579dbc58a99ec88de/696b9a92db484dacf709fdb2) (Hybrid Analysis): Lists the strings in an Apple-signed copy built with the macOS 26.2 SDK. No antivirus engine flagged it.
2. [Frauddefensed process consuming most CPU](https://web.archive.org/web/20261120130001/https://discussions.apple.com/thread/256165324) (Apple Community, archived copy): User report of high CPU use, without a cause; replies call the process legitimate.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss frauddefensed

Seen it use too much CPU, or know what is missing here? [Open an issue about frauddefensed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=frauddefensed%3A%20&process=frauddefensed) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22frauddefensed%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/frauddefensed.md)
