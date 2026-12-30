---
name: "com.apple.BKAgentService"
summary: "Background helper for Apple Books. Its container holds the Books library, and Books shows its errors when a book fails to open."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/BookKit.framework/Versions/A/XPCServices/com.apple.BKAgentService.xpc/Contents/MacOS/com.apple.BKAgentService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.BKAgentService

Background helper for Apple Books. Its container holds the Books library, and Books shows its errors when a book fails to open.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple Books, Purchased books and audiobooks, Books in iCloud Drive |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about com.apple.BKAgentService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.BKAgentService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.BKAgentService%3A%20&process=com.apple.BKAgentService) |

## What it does

This sandboxed XPC service in Apple's private BookKit framework has entitlements for iCloud containers, the book store part of CommerceKit, and FairPlay (fpsd), which suggests that it handles purchases, downloads and iCloud storage for Books. Apple does not document it.

**History.** A user reported it running on OS X El Capitan 10.11.6; when it first appeared is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BKAgentService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BookKit.framework/Versions/A/XPCServices/com.apple.BKAgentService.xpc/Contents/MacOS/com.apple.BKAgentService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Opening books in Apple Books would probably fail. ([inferred](https://macreports.com/the-operation-couldnt-be-completed-bkagentserviceerrordomain-error-8-fix/))

**Supported way to turn it off.** For iCloud syncing of Books only: System Settings \> your name \> iCloud \> Drive \> See All \> Books. No source says that this stops the process.

## Why it gets busy

- One user on OS X 10.11.6 saw it pass 100% CPU after each sign-out from a user account, sometimes stopping after a few minutes. No cause was confirmed. ([reported](https://web.archive.org/web/20261119180456/https://discussions.apple.com/thread/7630503), not rechecked)

## What you can do

- For BKAgentServiceErrorDomain error 8: quit Books. Move the files inside ~/Library/Containers/com.apple.BKAgentService/Data/Documents/iBooks/Updates to the Desktop. Leave the Updates folder in place. Restart the Mac and open Books again. **Risk:** Keep the moved files until your books open, and do not touch the Books folder next to Updates. ([reported](https://macreports.com/the-operation-couldnt-be-completed-bkagentserviceerrordomain-error-8-fix/))
- If the error stays: quit Books, quit com.apple.BKAgentService in Activity Monitor, then reopen Books. **Risk:** May interrupt a book download or sync. ([reported](https://macreports.com/the-operation-couldnt-be-completed-bkagentserviceerrordomain-error-8-fix/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, iCloud files.
- **Entitlements:** 17, among them private user data (3), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** Probably iCloud and Apple's book store, judging by its entitlements; no source found lists the hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.access.read`

**Network and iCloud:** `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.developer.ubiquity-container-identifiers`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.private.commercekit.bookstore`, `com.apple.private.coreaudio.allow-aa-audiofile`, `com.apple.private.fpsd.client`, `com.apple.private.librarian.can-get-application-info`, `com.apple.security.app-sandbox`, `com.apple.security.files.bookmarks.app-scope`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Files

- `~/Library/Containers/com.apple.BKAgentService/Data/Documents/iBooks/Books`: Book files and Books.plist. Changing, renaming or deleting items here may break the Books library. ([source](https://www.idownloadblog.com/2018/05/24/ibooks-library-location-mac/))
- `~/Library/Containers/com.apple.BKAgentService/Data/Documents/iBooks/Updates`: Files left here have been linked to error 8. ([source](https://macreports.com/the-operation-couldnt-be-completed-bkagentserviceerrordomain-error-8-fix/))

## Security history

- [CVE-2019-8774](https://support.apple.com/103107), fixed in macOS Catalina 10.15: Parsing a maliciously crafted iBooks file may lead to a persistent denial-of-service. Apple names the component Books, not this process.
- [CVE-2019-8789](https://support.apple.com/103110), fixed in macOS Catalina 10.15.1: Parsing a maliciously crafted iBooks file may lead to disclosure of user information. Apple names the component Books, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.BKAgentService running at \>100% CPU](https://web.archive.org/web/20261119180456/https://discussions.apple.com/thread/7630503) (discussions.apple.com, archived copy): High CPU after sign-out, with a log line about com.apple.bird. No confirmed fix.
2. [The Operation Couldn't Be Completed. (BKAgentServiceErrorDomain Error 8.); Fix](https://macreports.com/the-operation-couldnt-be-completed-bkagentserviceerrordomain-error-8-fix/) (macreports.com, 2019-11-26): Full steps for error 8.
3. [macOS - Archive/Restore Library](https://tnahs.github.io/readstor/latest/apple-books/macos/archive-restore-library.html) (tnahs.github.io): How to archive and restore the Books containers, and why username and Books version must match.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss com.apple.BKAgentService

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.BKAgentService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.BKAgentService%3A%20&process=com.apple.BKAgentService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.BKAgentService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.bkagentservice.md)
