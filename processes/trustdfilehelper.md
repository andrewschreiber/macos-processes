---
name: "trustdFileHelper"
summary: "Helps trustd, the certificate trust service, by repairing ownership and permissions on its data files and removing old ones."
summary_basis: documented
path: "/usr/libexec/trustdFileHelper"
kind: daemon
launchd_labels: ["com.apple.trustdFileHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# trustdFileHelper

Helps trustd, the certificate trust service, by repairing ownership and permissions on its data files and removing old ones.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/trustdfilehelper)

## Why it gets busy

- trustd's files are missing or have the wrong owner or permissions. ([github.com](https://github.com/apple-oss-distributions/Security/blob/main/trust/trustd/trustdFileLocations.m), documented)

**Normal or not?** By design in Apple's source, it should be called only when file permissions need repair, not for every certificate check.

## Is trustdFileHelper a virus?

The genuine trustdFileHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.trustdFileHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/trustdFileHelper`.

## Can I disable trustdFileHelper?

- Wrong ownership or permissions would probably stay unrepaired, so trustd might not read or update revocation data or migrate older trust settings. ([github.com](https://github.com/apple-oss-distributions/Security/blob/main/trust/trustd/trustdFileHelper/trustdFileHelper.m), inferred)

## What does trustdFileHelper do?

It runs as root, offers one Mach service, com.apple.trustdFileHelper, and per its man page is not meant to be run directly. In Apple's published source, it fixes the certificate revocation database and trust settings files, prepares an analytics folder, and deletes leftover databases from older locations.

**Starts.** On demand.

**Connected with.** Certificate trust checks, Certificate trust settings.

**History.** The man page is dated December 17, 2020, and Apple's published source file 2020 to 2021.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 3 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3, among them protected system storage (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.trustdFileHelper`.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.SFAnalytics`
- `com.apple.private.security.storage.trustd`
- `com.apple.private.security.storage.trustd-private`

</details>

## Files

- `/Library/Security/Trust Settings`: The helper makes the .plist files here readable so trustd can migrate them. ([source](https://github.com/apple-oss-distributions/Security/blob/main/trust/trustd/trustdFileHelper/trustdFileHelper.m))
- `/var/protected/trustd`: trustd's protected data folder, per Apple's source comments, with the valid.sqlite3 revocation database. The location may differ by macOS version. ([source](https://github.com/apple-oss-distributions/Security/blob/main/trust/trustd/trustdFileLocations.m))

## launchd jobs

- `com.apple.trustdFileHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.trustdFileHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [trustdFileHelper.m](https://github.com/apple-oss-distributions/Security/blob/main/trust/trustd/trustdFileHelper/trustdFileHelper.m) (github.com/apple-oss-distributions): The helper's source, with every file it repairs or deletes.
2. [trustdFileLocations.m](https://github.com/apple-oss-distributions/Security/blob/main/trust/trustd/trustdFileLocations.m) (github.com/apple-oss-distributions): The exact file checks that decide whether the helper is called.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about trustdFileHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=trustdFileHelper%3A%20&process=trustdFileHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22trustdFileHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
