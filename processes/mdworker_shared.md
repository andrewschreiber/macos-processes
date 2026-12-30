---
name: "mdworker_shared"
summary: "Spotlight's indexing worker, which extracts metadata and text from new and changed files through importer plugins for the Spotlight index."
summary_basis: reported
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdworker_shared"
kind: agent
launchd_labels: ["com.apple.mdworker.application","com.apple.mdworker.mail","com.apple.mdworker.shared"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mdworker\_shared

Spotlight's indexing worker, which extracts metadata and text from new and changed files through importer plugins for the Spotlight index.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mdworker_shared)

## Why it gets busy

- Many new or changed files, for example after moving data to a Mac. Apple says indexing can take hours or even days, depending on the amount of data. ([support.apple.com](https://support.apple.com/en-us/102321), documented)
- A macOS upgrade. Several recent ones appear to have caused prolonged indexing at startup. ([eclecticlight.co](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/), reported)
- Login on a Mac that is shut down daily. Spotlight does much of its indexing and index maintenance shortly after login. ([eclecticlight.co](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/), reported)
- A malformed file or buggy importer that makes the worker crash repeatedly. ([eclecticlight.co](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/), reported)

**Normal or not?** Several copies that come and go are normal. In one published test, workers ran for 1 to 4 seconds each. Long indexing after an upgrade or a large copy can also be normal, and on Apple silicon it runs mostly on Efficiency cores. Repeated crashes and restarts of a worker in the log point to a bad file or importer.

## What you can do

- Let indexing finish. It is quicker when the Mac is not in use, connected to power and online. **Risk:** Can take hours or even days. ([support.apple.com](https://support.apple.com/en-us/102321), documented)
- Look in the log for repeated mdworker crashes and remove the file that causes them, if you can identify it. Run mdimport -L to list installed importers. **Risk:** The log may not name the file, and you could remove the wrong one. Keep a copy first. ([eclecticlight.co](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/), reported)
- Reindex one disk or folder: in System Settings \> Spotlight \> Search Privacy, add it, wait a few seconds, remove it, then click Done. **Risk:** Reindexing that item can take hours or even days. ([support.apple.com](https://support.apple.com/en-us/102321), documented)

## Is mdworker\_shared a virus?

The genuine mdworker\_shared is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdworker_shared"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdworker_shared`.

## Can I disable mdworker\_shared?

- Searches would probably miss new and changed files or show old results. ([eclecticlight.co](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/), inferred)

**Supported way to turn it off.** System Settings \> Spotlight \> Search Privacy. Spotlight does not index or search disks and folders in this list, but the rest of Spotlight stays on.

## What does mdworker\_shared do?

The mds\_stores process compresses the data that workers extract. Microsoft describes mdworker as a heavily sandboxed task that runs the plugin code.

**Starts.** On demand.

**Connected with.** Spotlight search, System Settings \> Spotlight, Spotlight importer plugins (.mdimporter).

**History.** A bug in Apple's Rich Text importer kept the contents of Rich Text files out of the index from macOS 10.15.6 until 11.3. macOS 27.0 fixed long-standing indexing bugs with some plain text files.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 167 times in the first hour |
| Memory, login screen | 6.5 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, reminders, all files (Full Disk Access).
- **Entitlements:** 11, among them private user data (2), protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mdworker.application`, `com.apple.mdworker.mail`, `com.apple.mdworker.shared`.

<details><summary>All 11 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.Mail`
- `com.apple.private.security.storage.Suggestions`

**Other**

- `com.apple.private.accounts.allaccounts`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.sender.importer`
- `com.apple.private.disable-log-mach-ports`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `com.apple.security.hardened-process.vfs.resolve-flags`

</details>

## Files

- `/.Spotlight-V100`: Hidden Spotlight index folder at the top level of each volume. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))
- `/System/Library/Spotlight`: Importer plugins included with macOS, for example RichText.mdimporter. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))
- `/Library/Spotlight`: Additional importers for all users. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))
- `~/Library/Spotlight`: Sometimes holds additional importers for one user. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))

## launchd jobs

- `com.apple.mdworker.application` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mdworker.application.plist`
- `com.apple.mdworker.mail` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mdworker.mail.plist`
- `com.apple.mdworker.shared` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mdworker.shared.plist`

## Security history

- [CVE-2025-31199](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to access sensitive user data. Microsoft's report ties this flaw to Spotlight importer plugins that run in mdworker. Apple names the component Logging, not this process.

## Discussion elsewhere

1. [In the background: Spotlight indexing](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/) (eclecticlight.co, 2026-02-10): Measurements showing why long indexing after login or an upgrade may well be normal.
2. [Sploitlight: Analyzing a Spotlight-based macOS TCC vulnerability](https://www.microsoft.com/en-us/security/blog/2025/07/28/sploitlight-analyzing-a-spotlight-based-macos-tcc-vulnerability) (microsoft.com, 2025-07-28): Background on CVE-2025-31199 and how the worker sandbox and importers relate to privacy controls.
3. [How Spotlight indexes in Golden Gate](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/) (eclecticlight.co, 2026-10-20): Log-based timeline of workers, PDF text extraction and image analysis on macOS 27.0.1.
4. [Spotlight problems: mds\_stores and mdworker in trouble](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/) (eclecticlight.co, 2022-12-08): How malformed files crash mdworker, how to list importers, and how to tackle busy mds\_stores, including external disks.
5. [Sploitlight: Hunting Beyond the Patch](https://techcommunity.microsoft.com/blog/microsoftsecurityexperts/sploitlight-hunting-beyond-the-patch/4463549) (techcommunity.microsoft.com, 2025-11-13): Hunting queries for defenders and advice on a baseline for Spotlight activity.

## What is missing

Result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about mdworker\_shared](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdworker_shared%3A%20&process=mdworker_shared) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdworker_shared%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
