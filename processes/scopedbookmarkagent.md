---
name: "ScopedBookmarkAgent"
summary: "Creates and resolves security-scoped bookmarks, which let sandboxed apps reopen files and folders you gave them access to."
summary_basis: documented
path: "/System/Library/CoreServices/ScopedBookmarkAgent"
kind: agent
launchd_labels: ["com.apple.scopedbookmarksagent.xpc"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScopedBookmarkAgent

Creates and resolves security-scoped bookmarks, which let sandboxed apps reopen files and folders you gave them access to.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Sandbox file access, Open and save panels in some apps, Apps that remember chosen files and folders, Login keychain prompts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ScopedBookmarkAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScopedBookmarkAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScopedBookmarkAgent%3A%20&process=ScopedBookmarkAgent) |

## What it does

It runs per user, outside the App Sandbox, and signs each bookmark with a cookie derived from the user's secret key. On resolving, it checks the cookie and issues a new sandbox extension, over the Mach service com.apple.scopedbookmarksagent.xpc.

**History.** A macOS 15.0 bug could hang the agent if it started while the keychain was locked. March 2025 security updates moved its key from the login keychain to the data protection keychain.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScopedBookmarkAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ScopedBookmarkAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps cannot create or resolve security-scoped bookmarks, so they can lose saved file and folder access. ([inferred](https://mothersruin.com/software/Archaeology/reverse/bookmarks.html))
- Apps that store files as security-scoped bookmarks can stop accepting files, as Yoink did during the macOS 15.0 hang. ([reported](https://blog.eternalstorms.at/2024/10/09/psa-a-bug-in-macos-15-sequoia-is-causing-issues-in-yoink-transloader-and-other-devs-apps/))
- An app can freeze after you click Open in a file panel if the agent does not answer, as reported for an Electron app. ([reported](https://github.com/electron/electron/issues/54737))

## Why it gets busy

- It cannot read its keychain key. One report on macOS 26.7 shows it logging errSecInteractionNotAllowed and retrying every 60 seconds. ([reported](https://github.com/electron/electron/issues/54736))

## What you can do

- If apps on macOS 15.0 or 15.0.1 fail with "Failed to retrieve app-scope key", update macOS. Apple's engineer says 15.2, 14.7.3 and 13.7.3 fully resolved the bug. **Risk:** Some users who went to 13.7.5 or 14.7.5, where the key moved, found that old bookmarks no longer resolved. ([documented](https://developer.apple.com/forums/thread/764435?page=2))
- If the agent hangs on an affected version, log out and back in, as an Apple engineer advises. **Risk:** Closes all apps, so save your work first. The hang can return until macOS is updated. ([documented](https://developer.apple.com/forums/thread/765433))
- Quit the affected app, quit ScopedBookmarkAgent in Activity Monitor, then reopen the app. This was reported for the macOS 15.0 hang. **Risk:** Temporary relief. Other apps creating or resolving bookmarks at that moment can fail. ([reported](https://blog.eternalstorms.at/2024/10/09/psa-a-bug-in-macos-15-sequoia-is-causing-issues-in-yoink-transloader-and-other-devs-apps/))
- If an app lost file access after an update, choose the file or folder again in that app to make a new bookmark. **Risk:** Must be repeated for each lost item. Old bookmarks stay broken. ([inferred](https://developer.apple.com/forums/thread/779247))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 8, among them private user data (1), security controls (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.scopedbookmarksagent.xpc`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Security controls:** `com.apple.private.netauth.quarantine.opt-out`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.netauth.user.auth`, `com.apple.private.netauth.get-credentials`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`

</details>

## Files

- `~/Library/Keychains/[UUID]/keychain-2.db`: Data protection keychain, which has held the secret key since macOS 15.4, 14.7.5 and 13.7.5, along with other keychain items. ([source](https://mothersruin.com/software/Archaeology/reverse/bookmarks.html))
- `Login keychain item: com.apple.scopedbookmarksagent.xpc`: Held the secret key before March 2025. ([source](https://mothersruin.com/software/Archaeology/reverse/bookmarks.html))
- `Login keychain item: com.apple.scopedbookmarksagent.xpc.encrypted`: An encrypted copy of the key, seen on newer versions. The source does not know why it exists. ([source](https://mothersruin.com/software/Archaeology/reverse/bookmarks.html))

## launchd jobs

- `com.apple.scopedbookmarksagent.xpc` (agent): `/System/Library/LaunchAgents/com.apple.scopedbookmarkagent.xpc.plist`

## Security history

- [CVE-2025-31191](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to access sensitive user data. Apple names the component CoreServices, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Analyzing CVE-2025-31191: A macOS security-scoped bookmarks-based sandbox escape](https://microsoft.com/en-us/security/blog/2025/05/01/analyzing-cve-2025-31191-a-macos-security-scoped-bookmarks-based-sandbox-escape) (Microsoft Security Blog, 2025-05-01): The finder's analysis of the flaw, with the Defender alert name.
2. [Security scoped bookmarks not valid anymore in macOS 14.7.5 / 13.7.5](https://developer.apple.com/forums/thread/779247) (Apple Developer Forums, 2025-04): An Apple engineer explains the key move, self-repair logic and why old bookmarks can break.
3. [\[Bug\]: macOS showOpenDialog can hang the app after Open even without securityScopedBookmarks](https://github.com/electron/electron/issues/54737) (GitHub, 2026-10-07): Stack samples from macOS 26.7 show an app frozen waiting for the agent.
4. [\[macOS Sequoia\] Sudden surge of "failed to retrieve app-scope key" logs and failed URL security scoping](https://developer.apple.com/forums/thread/765433) (Apple Developer Forums, 2024-10): Shows the exact error text, with Apple's accepted answer.
5. [Creating file bookmarks doesn't work anymore on macOS 15 Sequoia](https://developer.apple.com/forums/thread/764435?page=2) (Apple Developer Forums): An Apple engineer gives the hang's cause and the builds with the full fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss ScopedBookmarkAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ScopedBookmarkAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScopedBookmarkAgent%3A%20&process=ScopedBookmarkAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScopedBookmarkAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/scopedbookmarkagent.md)
