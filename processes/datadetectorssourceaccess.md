---
name: "DataDetectorsSourceAccess"
summary: "Controls access to the content of the dynamic data sources that Data Detectors uses. Data Detectors finds things like dates, addresses and phone numbers in text."
summary_basis: documented
path: "/usr/libexec/DataDetectorsSourceAccess"
kind: daemon
launchd_labels: ["com.apple.DataDetectorsSourceAccess"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DataDetectorsSourceAccess

Controls access to the content of the dynamic data sources that Data Detectors uses. Data Detectors finds things like dates, addresses and phone numbers in text.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_datadetectors |
| Starts | On demand |
| Connected with | Data Detectors in text (Edit \> Substitutions \> Data Detectors) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about DataDetectorsSourceAccess](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DataDetectorsSourceAccess%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DataDetectorsSourceAccess%3A%20&process=DataDetectorsSourceAccess) |

## What it does

launchd runs this helper daemon as the dedicated user \_datadetectors, and clients reach it through the Mach service com.apple.DataDetectorsSourceAccess. Its one entitlement names a protected storage class for Data Detectors, and Apple's man page says not to run it directly.

**History.** Its man page is dated June 16, 2016, and an online copy was generated from Mac OS X 10.12.3, so it existed by then.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DataDetectorsSourceAccess"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/DataDetectorsSourceAccess`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that use Data Detectors would probably lose access to its dynamic sources. No source says which detections would fail. (inferred)

**Supported way to turn it off.** In some apps, Edit \> Substitutions \> Data Detectors turns detection on or off in that app. Apple does not say that it stops this daemon.

## What it can reach

- **Entitlements:** 1, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DataDetectorsSourceAccess`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.datadetectors`

</details>

## launchd jobs

- `com.apple.DataDetectorsSourceAccess` (daemon): `/System/Library/LaunchDaemons/com.apple.DataDetectorsSourceAccess.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [DataDetectorsSourceAccess(8) man page](https://www.manpagez.com/man/8/DataDetectorsSourceAccess/) (manpagez.com, 2016-06-16): Apple's man page, from Mac OS X 10.12.3.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss DataDetectorsSourceAccess

Seen it use too much CPU, or know what is missing here? [Open an issue about DataDetectorsSourceAccess](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DataDetectorsSourceAccess%3A%20&process=DataDetectorsSourceAccess) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DataDetectorsSourceAccess%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/datadetectorssourceaccess.md)
