---
name: "kcproxy"
summary: "Performs keychain operations that need administrator rights, after checking authorization. launchd starts it when needed."
summary_basis: documented
path: "/usr/libexec/kcproxy"
kind: daemon
launchd_labels: ["com.apple.kcproxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kcproxy

Performs keychain operations that need administrator rights, after checking authorization. launchd starts it when needed.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Keychain Access, System keychain |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about kcproxy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcproxy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcproxy%3A%20&process=kcproxy) |

## What it does

Apple's man page calls it Keychain Proxy and says it is not meant to be run directly. It runs as root and is reached through the Mach service com.apple.kcproxy.

**History.** In Mac OS X 10.4.8, kcproxy was a helper inside Keychain Access.app. The record for CVE-2007-0345 lists it among programs with weak file permissions that let local administrators gain root. It is now at /usr/libexec/kcproxy. Its man page is dated February 2, 2012.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.kcproxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kcproxy`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Keychain changes that need administrator rights, such as System keychain edits in Keychain Access, would probably fail. (inferred)

## Why it gets busy

**Normal or not?** Forum replies say the "kcproxy wants to make changes" prompt appears when someone makes a keychain change that needs administrator rights, mainly from a standard account. Apple's copy is at /usr/libexec/kcproxy with the signing identifier com.apple.kcproxy.

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.kcproxy`.

## launchd jobs

- `com.apple.kcproxy` (daemon): `/System/Library/LaunchDaemons/com.apple.kcproxy.plist`

## Security history

- [CVE-2026-132309](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: A local attacker may gain access to Keychain items. Apple's entry names Keychain Access, not kcproxy. Apple names the component Keychain Access, not this process.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss kcproxy

Seen it use too much CPU, or know what is missing here? [Open an issue about kcproxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcproxy%3A%20&process=kcproxy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcproxy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kcproxy.md)
