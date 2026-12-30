---
name: "NetAuthAgent"
summary: "Shows the dialogs for connecting to a network file server: name, password, and which shares to mount."
summary_basis: documented
path: "/System/Library/CoreServices/NetAuthAgent.app/Contents/MacOS/NetAuthAgent"
kind: daemon and agent
launchd_labels: ["com.apple.netauth.user.gui","com.apple.netauth.sys.gui"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NetAuthAgent

Shows the dialogs for connecting to a network file server: name, password, and which shares to mount.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Finder: Go \> Connect to Server, Network file shares such as SMB, Server passwords saved in the keychain |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about NetAuthAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NetAuthAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NetAuthAgent%3A%20&process=NetAuthAgent) |

## What it does

NetAuthSysAgent, in the same app bundle, mounts the shares and calls NetAuthAgent when a dialog is needed. launchd defines two jobs for it: an agent that runs as the logged-in user and a daemon that runs as root.

**History.** macOS Sequoia 15.1 added entitlement checks to NetAuth after a flaw that could let a malicious app leak a user's credentials.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.NetAuthAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/NetAuthAgent.app/Contents/MacOS/NetAuthAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably no login or share selection dialog, so server connections that need your input could not finish. (inferred)

## Why it gets busy

**Normal or not?** A request to click Connect before a server reconnects can be normal. Since macOS 10.12, Apple asks this for volumes that need a name and password, even when saved in the keychain.

## What you can do

- If macOS asks you to confirm every reconnection to a server, an admin can run: sudo defaults write /Library/Preferences/com.apple.NetworkAuthorization AllowUnknownServers -bool YES. Apple's article for this is archived and requires macOS 10.12.2 or later. **Risk:** Removes a check that helps keep your login from unintended servers. Apple says to delete the key to restore the more secure default. ([documented](https://support.apple.com/HT207112))
- If a mount request does nothing, NetAuthSysAgent may be stuck. A university Mac support team ends it with: killall NetAuthSysAgent. **Risk:** Mount requests in progress will probably fail and need repeating. ([reported](https://nsm.faumac.rrze.fau.de/docs/troubleshooting/))

## What it can reach

- **Entitlements:** 3, among them security controls (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.netauth.user.gui`, `com.apple.netauth.sys.gui`.
- **Network:** For SMB, it handles the authentication side. The smbfs kernel extension carries the actual file sharing traffic, so that traffic appears under kernel\_task, according to an Apple engineer.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.security.application-groups`

</details>

## Files

- `/Library/Preferences/com.apple.NetworkAuthorization.plist`: Holds the AllowUnknownServers key, if an admin set it, which controls the confirmation before connecting to a server. ([source](https://support.apple.com/HT207112))

## launchd jobs

- `com.apple.netauth.user.gui` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.netauth.user.gui.plist`
- `com.apple.netauth.sys.gui` (daemon): `/System/Library/LaunchDaemons/com.apple.netauth.sys.gui.plist`

## Security history

- [CVE-2024-54471](https://support.apple.com/en-us/121564), fixed in macOS Sequoia 15.1: A malicious application may be able to leak a user's credentials. Apple names the component NetAuth, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SMB traffic not received for App Proxy on macOS](https://developer.apple.com/forums/thread/724560) (Apple Developer Forums, 2023-02): An Apple engineer explains why per-app VPN and proxy rules for this process miss SMB traffic.
2. [NetAuthSysAgent wants to use the "login" keychain](https://developer.apple.com/forums/thread/61951) (Apple Developer Forums, 2016-09): Several macOS Sierra users describe repeated keychain prompts from NetAuthSysAgent with scripted NAS mounts.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy

## Discuss NetAuthAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about NetAuthAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NetAuthAgent%3A%20&process=NetAuthAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NetAuthAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/netauthagent.md)
