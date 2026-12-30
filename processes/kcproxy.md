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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/kcproxy)

## Normal or not?

Forum replies say the "kcproxy wants to make changes" prompt appears when someone makes a keychain change that needs administrator rights, mainly from a standard account. Apple's copy is at /usr/libexec/kcproxy with the signing identifier com.apple.kcproxy.

## Is kcproxy a virus?

The genuine kcproxy is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.kcproxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/kcproxy`.

## Can I disable kcproxy?

- Keychain changes that need administrator rights, such as System keychain edits in Keychain Access, would probably fail. (inferred)

## What does kcproxy do?

Apple's man page calls it Keychain Proxy and says it is not meant to be run directly. It runs as root and is reached through the Mach service com.apple.kcproxy.

**Starts.** On demand.

**Connected with.** Keychain Access, System keychain.

**History.** In Mac OS X 10.4.8, kcproxy was a helper inside Keychain Access.app. The record for CVE-2007-0345 lists it among programs with weak file permissions that let local administrators gain root. It is now at /usr/libexec/kcproxy. Its man page is dated February 2, 2012.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.kcproxy`.

## launchd jobs

- `com.apple.kcproxy` (daemon): `/System/Library/LaunchDaemons/com.apple.kcproxy.plist`

## Security history

- [CVE-2026-132309](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: A local attacker may gain access to Keychain items. Apple's entry names Keychain Access, not kcproxy. Apple names the component Keychain Access, not this process.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about kcproxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kcproxy%3A%20&process=kcproxy) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kcproxy%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
