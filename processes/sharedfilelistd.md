---
name: "sharedfilelistd"
summary: "Keeps lists of recent and favorite items: Recent Items in the Apple menu, Open Recent in apps, and part of the Finder sidebar."
summary_basis: documented
path: "/System/Library/CoreServices/sharedfilelistd"
kind: daemon
launchd_labels: ["com.apple.coreservices.sharedfilelistd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sharedfilelistd

Keeps lists of recent and favorite items: Recent Items in the Apple menu, Open Recent in apps, and part of the Finder sidebar.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apple menu \> Recent Items, File \> Open Recent in apps, Finder sidebar |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about sharedfilelistd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sharedfilelistd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sharedfilelistd%3A%20&process=sharedfilelistd) |

## What it does

The lists also cover volumes, and its entitlements include access to their protected storage and adding security scope to bookmarks. The man page points to sfltool as the related command.

**History.** The lists used the .sfl extension in macOS Sierra (2017 article), .sfl2 in a script for macOS 10.13, and .sfl3 on macOS Sequoia, as one user found. The man page is dated May 10, 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sharedfilelistd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/sharedfilelistd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.2 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2.7 to 2.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.coreservices.sharedfilelistd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Recent Items and Open Recent would probably stop updating or appear empty. (inferred)
- Its parts of the Finder sidebar would probably not load or save changes. (inferred)

## Why it gets busy

- One user reported Finder hangs with this process near 100% CPU, mostly after using an Open or Save dialog with a network share. ([reported](https://web.archive.org/web/20261120154647/https://discussions.apple.com/thread/7263693), not rechecked)
- Very slow startup on macOS Catalina with this process above 100% CPU. The user saw it only in the main account, not in a new one. ([reported](https://web.archive.org/web/20261118105619/https://discussions.apple.com/thread/253789049), not rechecked)
- Finder freezes for about 30 seconds at login on High Sierra, with this process above 100% CPU until its use drops. ([reported](https://web.archive.org/web/20261120122226/https://discussions.apple.com/thread/8491257), not rechecked)

**Normal or not?** Two copies, one for the logged-in user and one for root, are expected. An article on macOS Sierra notes that a copy can keep running but misbehave, which left Recent Items empty in open apps.

## What you can do

- If Recent Items stay empty or stop updating, run: killall sharedfilelistd. launchd restarts it. **Risk:** It may not repair the list files, so the fault can return. The source article prefers a full restart of the Mac. ([reported](https://eclecticlight.co/2017/08/10/recent-items-launch-services-and-sharedfilelists/))
- If one app keeps showing old recent files, quit it, delete only its list file in the com.apple.sharedfilelist folder, then run: killall sharedfilelistd. **Risk:** That app loses its recent documents list. Without killall, the file reportedly came back. Do not delete the whole folder, which holds other lists. ([reported](https://forum.sublimetext.com/t/hide-remove-list-of-recent-files-on-right-click-on-dock-icon-mac/65920))
- To empty the global list, choose Apple menu \> Recent Items \> Clear Menu. **Risk:** Removes the Recent Items entries. ([documented](https://support.apple.com/guide/mac-help/open-recently-used-items-on-mac-mchlp2724/27/mac/27))
- To change how many items are kept, set the number next to "Recent documents, applications, and servers" in System Settings \> Menu Bar. **Risk:** A lower number drops older entries. ([documented](https://support.apple.com/guide/mac-help/open-recently-used-items-on-mac-mchlp2724/27/mac/27))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 4, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreservices.sharedfilelistd.xpc`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.sharedfilelist`

**Other:** `com.apple.private.coreservices.add-bookmark-security-scope`, `com.apple.private.launchservices.allowedtosetlauncheraudittoken`

</details>

## Files

- `~/Library/Application Support/com.apple.sharedfilelist/`: The stored lists, as named in the man page, which can reveal the files and servers a user opened.
- `~/Library/Application Support/com.apple.sharedfilelist/com.apple.LSSharedFileList.ApplicationRecentDocuments/`: Recent documents, one list per app. In macOS Sierra, records had no dates and could be very old, because a list is only maintained while its app is open. ([source](https://eclecticlight.co/2017/08/10/recent-items-launch-services-and-sharedfilelists/))
- `/System/Library/LaunchAgents/com.apple.coreservices.sharedfilelistd.plist`: The per-user agent's launchd job, guarded by System Integrity Protection. ([source](https://eclecticlight.co/2017/08/10/recent-items-launch-services-and-sharedfilelists/))

## launchd jobs

- `com.apple.coreservices.sharedfilelistd` (daemon): `/System/Library/LaunchDaemons/com.apple.coreservices.sharedfilelistd.plist`

## Security history

- [CVE-2025-43286](https://support.apple.com/en-am/125110), fixed in macOS Tahoe 26: An app may be able to break out of its sandbox. Apple names the component SharedFileList, not this process.
- [CVE-2025-43291](https://support.apple.com/en-am/125110), fixed in macOS Tahoe 26: An app may be able to modify protected parts of the file system. Apple names the component SharedFileList, not this process.
- [CVE-2025-43293](https://support.apple.com/en-am/125110), fixed in macOS Tahoe 26: An app may be able to access sensitive user data. Apple names the component SharedFileList, not this process.
- [CVE-2025-43369](https://support.apple.com/en-am/125110), fixed in macOS Tahoe 26: An app may be able to access protected user data. Apple names the component SharedFileList, not this process.
- [CVE-2025-31247](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: An attacker may gain access to protected parts of the file system. Apple names the component SharedFileList, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Hide/remove list of recent files on right click on dock icon MAC](https://forum.sublimetext.com/t/hide-remove-list-of-recent-files-on-right-click-on-dock-icon-mac/65920) (Sublime Forum, 2022-11-10): Full steps to clear one app's recent files, with later confirmations, including one on macOS Sequoia.
2. [Recent Items, Launch Services, and SharedFileLists](https://eclecticlight.co/2017/08/10/recent-items-launch-services-and-sharedfilelists/) (The Eclectic Light Company, 2017-08-10): How lists are updated and trimmed, how to find their log entries, and one failure case.
3. [Modify 10.13 (SFL2) Server Favorites list](https://gist.github.com/korylprince/be2e09e049d2fd721ce769770d983850) (GitHub Gist): Admin scripts that edit the server favorites list, with user reports on which macOS versions they work.
4. [sharedfilelistd freezes Finder](https://web.archive.org/web/20261120154647/https://discussions.apple.com/thread/7263693) (Apple Community, archived copy): Report linking Finder hangs to Open and Save dialogs on network shares.
5. [Sharedfilelistd is recently causing 7 minute startup time](https://web.archive.org/web/20261118105619/https://discussions.apple.com/thread/253789049) (Apple Community, archived copy): Report of high CPU use at startup on Catalina, narrowed to one user account.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss sharedfilelistd

Seen it use too much CPU, or know what is missing here? [Open an issue about sharedfilelistd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sharedfilelistd%3A%20&process=sharedfilelistd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sharedfilelistd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sharedfilelistd.md)
