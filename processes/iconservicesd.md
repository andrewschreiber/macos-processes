---
name: "iconservicesd"
summary: "Adds and removes images in the shared macOS icon cache, so that apps such as Finder can show icons quickly."
summary_basis: documented
path: "/System/Library/CoreServices/iconservicesd"
kind: daemon
launchd_labels: ["com.apple.iconservices.iconservicesd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# iconservicesd

Adds and removes images in the shared macOS icon cache, so that apps such as Finder can show icons quickly.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_iconservices

[Web page with charts](https://usesour.com/docs/macos/iconservicesd)

## Why it gets busy

- Probably when many icons must be stored again, for example after cache deletion, though the source describes iconservicesagent, not this daemon, as busy then. ([eclecticlight.co](https://eclecticlight.co/2019/01/30/why-doesnt-that-documents-icon-display-properly-beyond-quicklook/), inferred)

## What you can do

- If icons stay wrong or generic, the author suggests deleting /Library/Caches/com.apple.iconservices.store with administrator rights, then restarting so macOS rebuilds it. The instructions date from macOS Mojave. **Risk:** Needs a sudo delete command the author calls potentially dangerous; the author says to make a full backup first. Rebuilding takes plenty of time. One reader saw 'Operation not permitted' errors. ([eclecticlight.co](https://eclecticlight.co/2019/01/30/why-doesnt-that-documents-icon-display-properly-beyond-quicklook/), reported)

## Is iconservicesd a virus?

The genuine iconservicesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.iconservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/iconservicesd`.

## Can I disable iconservicesd?

- Probably the icon cache is not updated, so icons could load slowly or appear generic or out of date. (inferred)

**`launchctl disable`** (`com.apple.iconservices.iconservicesd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does iconservicesd do?

This launchd daemon starts at load, runs as the \_iconservices user, not root, and offers the Mach service com.apple.iconservices.store. According to The Eclectic Light Company, Finder asks IconServices for an icon, IconServices calls iconservicesd to check the cache, and a separate process, iconservicesagent, reads icon resources and generates the images.

**Starts.** At startup.

**Connected with.** Finder icons, App icons, Document icons.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.iconservices.store`.

## Files

- `/Library/Caches/com.apple.iconservices.store`: The main icon store. The source says it is locked away from all access. ([source](https://eclecticlight.co/2026/05/18/how-quicklook-provides-thumbnails-and-previews/))
- `/private/var/folders/.../C/com.apple.iconservices`: More IconServices cache data. The middle of the path differs, and the source does not say which process writes it. ([source](https://eclecticlight.co/2024/11/02/a-brief-history-of-icons-thumbnails-and-quicklook/))

## launchd jobs

- `com.apple.iconservices.iconservicesd` (daemon): `/System/Library/LaunchDaemons/com.apple.iconservices.iconservicesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Clearing the Icon Services Cache in Mojave](https://mjtsai.com/blog/2019/02/01/clearing-the-icon-services-cache-in-mojave/) (Michael Tsai, 2019-02-01): Reader results from Mojave to Monterey, including failed cache clearing.
2. [Why doesn't that document's icon display properly? Beyond QuickLook](https://eclecticlight.co/2019/01/30/why-doesnt-that-documents-icon-display-properly-beyond-quicklook/) (The Eclectic Light Company, 2019-01-30): Traces how a document gets its icon and how to clear the caches, with warnings.
3. [How QuickLook provides thumbnails and previews](https://eclecticlight.co/2026/05/18/how-quicklook-provides-thumbnails-and-previews/) (The Eclectic Light Company, 2026-05-18): Explains step by step how Icon Services, the thumbnail cache and QuickLook interact.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about iconservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iconservicesd%3A%20&process=iconservicesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iconservicesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
