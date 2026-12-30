---
name: "IOMFB_FDR_Loader"
summary: "Probably reads protected data that Apple calls FDR and hands it to the Apple silicon display driver at system start."
summary_basis: inferred
path: "/usr/bin/IOMFB_FDR_Loader"
kind: daemon
launchd_labels: ["com.apple.iomfb_fdr_loader"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IOMFB\_FDR\_Loader

Probably reads protected data that Apple calls FDR and hands it to the Apple silicon display driver at system start.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about IOMFB\_FDR\_Loader](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOMFB_FDR_Loader%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOMFB_FDR_Loader%3A%20&process=IOMFB_FDR_Loader) |

## What it does

Launchd runs it as root through the job com.apple.iomfb\_fdr\_loader, which offers no Mach services; its entitlements allow setting data blocks in IOMobileFramebuffer, Apple's display driver layer, and using FDR keys through the system keystore. Apple does not document it, and no source found says what the FDR data contains.

**History.** A July 2020 GitHub list of Arm-only executables already includes /usr/bin/IOMFB\_FDR\_Loader, and an entitlement database lists it in iOS 18.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.IOMFB_FDR_Loader"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/bin/IOMFB_FDR_Loader`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## Why it gets busy

**Normal or not?** On Intel Macs with macOS 11, the job could show status 78 or "Other"; an Apple Community reply, seen only in search results, calls this harmless because the program is built only for Apple silicon.

## What it can reach

- **Entitlements:** 9, among them credentials and keys (2), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.fdr-access`, `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.private.IOAESAccelerator.fdr-key-handle`, `com.apple.private.iomfb.set-block`, `com.apple.private.iomfb.set-block-client-profile`, `com.apple.private.xpc.launchd.ios-system-session`, `platform-application`

</details>

## launchd jobs

- `com.apple.iomfb_fdr_loader` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.iomfb_fdr_loader.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [J's Entitlement DataBase: IOMFB\_FDR\_Loader (iOS 18)](https://newosxbook.com/ent.php?osVer=iOS18&exec=IOMFB_FDR_Loader) (newosxbook.com): Entitlement values in the iOS 18 version, including the display driver client class it may open.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss IOMFB\_FDR\_Loader

Seen it use too much CPU, or know what is missing here? [Open an issue about IOMFB\_FDR\_Loader](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOMFB_FDR_Loader%3A%20&process=IOMFB_FDR_Loader) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOMFB_FDR_Loader%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/iomfb_fdr_loader.md)
