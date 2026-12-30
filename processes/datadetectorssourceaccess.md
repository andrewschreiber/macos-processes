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

macOS 13 to 27 · Macs and VMs · daemon, runs as \_datadetectors

[Web page with charts](https://usesour.com/docs/macos/datadetectorssourceaccess)

## Is DataDetectorsSourceAccess a virus?

The genuine DataDetectorsSourceAccess is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DataDetectorsSourceAccess"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/DataDetectorsSourceAccess`.

## Can I disable DataDetectorsSourceAccess?

- Apps that use Data Detectors would probably lose access to its dynamic sources. No source says which detections would fail. (inferred)

**Supported way to turn it off.** In some apps, Edit \> Substitutions \> Data Detectors turns detection on or off in that app. Apple does not say that it stops this daemon.

## What does DataDetectorsSourceAccess do?

launchd runs this helper daemon as the dedicated user \_datadetectors, and clients reach it through the Mach service com.apple.DataDetectorsSourceAccess. Its one entitlement names a protected storage class for Data Detectors, and Apple's man page says not to run it directly.

**Starts.** On demand.

**Connected with.** Data Detectors in text (Edit \> Substitutions \> Data Detectors).

**History.** Its man page is dated June 16, 2016, and an online copy was generated from Mac OS X 10.12.3, so it existed by then.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 1, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DataDetectorsSourceAccess`.

<details><summary>All 1 entitlement</summary>

**Protected system storage**

- `com.apple.rootless.storage.datadetectors`

</details>

## launchd jobs

- `com.apple.DataDetectorsSourceAccess` (daemon): `/System/Library/LaunchDaemons/com.apple.DataDetectorsSourceAccess.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [DataDetectorsSourceAccess(8) man page](https://www.manpagez.com/man/8/DataDetectorsSourceAccess/) (manpagez.com, 2016-06-16): Apple's man page, from Mac OS X 10.12.3.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about DataDetectorsSourceAccess](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DataDetectorsSourceAccess%3A%20&process=DataDetectorsSourceAccess) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DataDetectorsSourceAccess%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
