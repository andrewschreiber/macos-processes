---
name: "SafariBookmarksSyncAgent"
summary: "Syncs Safari bookmarks, Reading List and tabs between this Mac and iCloud, in the background as the logged-in user."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/SafariBookmarksSyncAgent"
kind: agent
launchd_labels: ["com.apple.SafariBookmarksSyncAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafariBookmarksSyncAgent

Syncs Safari bookmarks, Reading List and tabs between this Mac and iCloud, in the background as the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Safari bookmarks, Safari Reading List, Safari Tab Groups, iCloud Tabs (tabs open on other devices), iCloud settings for Safari |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14, 15 at `/System/Library/CoreServices/SafariSupport.bundle/Contents/MacOS/SafariBookmarksSyncAgent` |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SafariBookmarksSyncAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariBookmarksSyncAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariBookmarksSyncAgent%3A%20&process=SafariBookmarksSyncAgent) |

## What it does

This launch agent's launchd job registers a push service, so it can probably be woken when data changes on another device. Apple's man page says it has no configuration options and that users should not run it manually.

**History.** The man page is dated 26 December 2016. User reports of high CPU use go back at least to macOS High Sierra, in March 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariBookmarksSyncAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/SafariBookmarksSyncAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.24 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Bookmarks and Reading List items stop syncing with other devices. (inferred)
- Safari tabs stop syncing, so tabs from other devices may be missing or out of date. (inferred)

**Supported way to turn it off.** On macOS 15 or later: System Settings \> your name \> iCloud \> See All (next to Saved to iCloud) \> Safari.

## Why it gets busy

- The local Safari tabs database, SafariTabs.db, grows very large. A macOS 14.1 user found it at about 391 MB, with high CPU use and heavy disk writes. ([reported](https://web.archive.org/web/20261118134011/https://discussions.apple.com/thread/255269359), not rechecked)
- Bookmark sync fails with CloudKit errors. A High Sierra user saw high CPU and memory use with "Sync coordinator failed to sync bookmarks" in Console. ([reported](https://ausfestivus.wordpress.com/2018/03/20/macos-high-sierra-safaribookmarkssyncagent-cpu-problem/))
- Large writes to Safari databases, which a user in a 2022 thread saw even with iCloud sync off. ([reported](https://developer.apple.com/forums/thread/709111))

## What you can do

- In System Settings \> your name \> iCloud, turn Safari off, wait a few minutes, then turn it back on. Apple gives this step for bookmarks that do not sync. **Risk:** Apple's page does not say what happens to Safari data on this Mac meanwhile. Export your bookmarks first. ([documented](https://support.apple.com/en-gb/111761))
- Check that the Mac's date and time are correct, as Apple advises for bookmarks that do not sync. **Risk:** Low; only helps if the clock was wrong. ([documented](https://support.apple.com/en-gb/111761))
- Leave Safari off in iCloud settings. Two commenters on a High Sierra post said this stopped the high CPU use. **Risk:** Safari data no longer syncs with your other devices, and the problem is avoided, not repaired. ([reported](https://ausfestivus.wordpress.com/2018/03/20/macos-high-sierra-safaribookmarkssyncagent-cpu-problem/))
- Reset bookmark sync: export bookmarks, turn off Safari in iCloud on every device, delete the bookmarks on each, turn sync on again, then import the file. **Risk:** Deletes all bookmarks on all devices; a bad or missing export means they are lost. Reported on High Sierra, and one user still saw heavy disk writes afterward. ([reported](https://ausfestivus.wordpress.com/2018/03/20/macos-high-sierra-safaribookmarkssyncagent-cpu-problem/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 35, among them private user data (1), protected system storage (1), credentials and keys (1), Network and iCloud (14). They show what it may do, not what it does.
- **Mach services:** `com.apple.SafariBookmarksSyncAgent`, `com.apple.SafariBookmarksSyncAgent.Push`, `com.apple.private.alloy.safari.notify-idswake`.
- **Network:** Connects to iCloud through CloudKit, Apple's iCloud database service. Its entitlements also cover Apple push notifications and Apple's device messaging service (IDS), probably to learn about changes from other devices.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-extended-share-access`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.registration`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.interstellar.data-access`, `com.apple.private.safari.can-use-sandbox-broker`, `com.apple.private.safari.sync.service-identifier`, `com.apple.private.sociallayer.highlights`, `com.apple.runningboard.process-state`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.shortcuts.trigger-editing`, `com.apple.siri.VoiceShortcuts.xpc`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `SafariTabs.db`: Tabs database in the user's Safari container. ([source](https://web.archive.org/web/20261118134011/https://discussions.apple.com/thread/255269359))
- `CloudTabs.db`: A forum user saw this process write to it, before naming SafariTabs.db instead. ([source](https://developer.apple.com/forums/thread/709111))

## Management profile keys

- `allowCloudBookmarks (com.apple.applicationaccess)`: If false, disables iCloud Bookmark sync. Available since macOS 10.12; default is true. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.SafariBookmarksSyncAgent` (agent): `/System/Library/LaunchAgents/com.apple.SafariBookmarksSyncAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [MacOS High Sierra – SafariBookmarksSyncAgent CPU problem (updated 20180321)](https://ausfestivus.wordpress.com/2018/03/20/macos-high-sierra-safaribookmarkssyncagent-cpu-problem/) (Ausfestivus's Blog, 2018-03-20): Shows the Console errors and a full bookmark sync reset, with mixed reader results.
2. [SafariBookmarksSyncAgent high CPU, RAM, Disk usage on Mac and iPhone](https://web.archive.org/web/20261118134011/https://discussions.apple.com/thread/255269359) (Apple Community, 2023-11, archived copy): Links the load on macOS 14.1 to a growing SafariTabs.db, and shows it returning after sync is re-enabled.
3. [If your iCloud or Safari bookmarks aren't syncing](https://support.apple.com/en-gb/111761) (Apple Support, 2026-06-16): Apple's own steps for the sync feature, without naming this process.
4. [SafariBookmarksSyncAgent write too much to SSD](https://developer.apple.com/forums/thread/709111) (Apple Developer Forums): Users report heavy disk writes on macOS 12.4. One first blames CloudTabs.db, then SafariTabs.db.
5. [SafariBookmarksSyncAgent quits unexpectedly](https://developer.apple.com/forums/thread/769771) (Apple Developer Forums): Reports repeated crashes on macOS 14.7.1 while Xcode is open.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss SafariBookmarksSyncAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SafariBookmarksSyncAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafariBookmarksSyncAgent%3A%20&process=SafariBookmarksSyncAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafariBookmarksSyncAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/safaribookmarkssyncagent.md)
