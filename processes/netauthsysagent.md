---
name: "NetAuthSysAgent"
summary: "Mounts network shares, such as file server folders opened in Finder, and calls NetAuthAgent to show sign-in or share-choice dialogs."
summary_basis: documented
path: "/System/Library/CoreServices/NetAuthAgent.app/Contents/MacOS/NetAuthSysAgent"
kind: daemon and agent
launchd_labels: ["com.apple.netauth.user.auth","com.apple.netauth.sys.auth"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NetAuthSysAgent

Mounts network shares, such as file server folders opened in Finder, and calls NetAuthAgent to show sign-in or share-choice dialogs.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Finder: Go \> Connect to Server, Network file shares (SMB), Sign-in dialogs for file servers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about NetAuthSysAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NetAuthSysAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NetAuthSysAgent%3A%20&process=NetAuthSysAgent) |

## What it does

Two launchd jobs run it, a per-user agent (com.apple.netauth.user.auth) and a root daemon (com.apple.netauth.sys.auth), so a root copy beside a user copy fits its design. It is a separate program inside the NetAuthAgent app bundle.

**History.** It dates back to at least Mac OS X 10.5: Apple's 2010 security notes describe a flaw in it on 10.5.8. The current man page is dated April 20, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.NetAuthSysAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/NetAuthAgent.app/Contents/MacOS/NetAuthSysAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New network share mounts probably fail or wait. (inferred)
- Sign-in and share selection dialogs for file servers probably do not appear. ([inferred](https://manp.gs/mac/8/NetAuthAgent))

## Why it gets busy

**Normal or not?** Reported signs of trouble are a mount request that never runs (a stuck process) and Finder hanging when a share is connected or disappears.

## What you can do

- If a mount request hangs, run "killall NetAuthSysAgent" in Terminal, then reconnect to the share. A university Mac admin guide gives this as the only solution. **Risk:** Probably interrupts any mount or sign-in in progress. First save files open from a share. ([reported](https://nsm.faumac.rrze.fau.de/docs/troubleshooting/))
- If the hang remains, run the command with sudo, or stop NetAuthSysAgent in Activity Monitor. A macOS Catalina user reported that both worked for Finder hangs on Samba shares. **Risk:** With sudo it also stops the root copy, so it can interrupt mounts beyond your session. ([reported](https://www.empegbbs.com/ubbthreads.php/topics/372856/Re:_Shell_command_to_stop_NetA))
- To stop the Connect prompt on server reconnection, run: sudo defaults write /Library/Preferences/com.apple.NetworkAuthorization AllowUnknownServers -bool YES **Risk:** Less secure; Apple recommends the default. To restore it, run: sudo defaults delete /Library/Preferences/com.apple.NetworkAuthorization AllowUnknownServers ([documented](https://support.apple.com/HT207112))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppData`, `kTCCServiceSystemPolicyNetworkVolumes`.
- **Entitlements:** 8, among them private user data (2), security controls (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.netauth.user.auth`, `com.apple.netauth.sys.auth`.
- **Network:** Probably contacts the file servers you connect to, for sign-in and mounting. An Apple engineer says the smbfs kernel extension does the actual SMB networking.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.private.netauth.useragent.allow`, `com.apple.security.application-groups`, `com.apple.sharing.Client`, `com.apple.sharing.appleidauthentication`

</details>

## Files

- `/Library/Preferences/com.apple.NetworkAuthorization.plist`: Holds the AllowUnknownServers setting for the reconnection prompt, and may not exist until that is written. Apple's article does not name the process that reads it. ([source](https://support.apple.com/HT207112))

## launchd jobs

- `com.apple.netauth.user.auth` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.netauth.user.auth.plist`
- `com.apple.netauth.sys.auth` (daemon): `/System/Library/LaunchDaemons/com.apple.netauth.sys.auth.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SMB traffic not received for App Proxy on macOS](https://developer.apple.com/forums/thread/724560) (Apple Developer Forums, 2023): A developer finds this process behind SMB traffic, and an Apple engineer replies about smbfs.
2. [Shell command to stop NetAuthSysAgent on Mac OS Catalina](https://www.empegbbs.com/ubbthreads.php/topics/372856/Re:_Shell_command_to_stop_NetA) (empegbbs.com, 2020): Details Finder hangs with Samba shares and compares commands that stop the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy

## Discuss NetAuthSysAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about NetAuthSysAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NetAuthSysAgent%3A%20&process=NetAuthSysAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NetAuthSysAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/netauthsysagent.md)
