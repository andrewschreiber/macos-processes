---
name: "eapolcfg_auth"
summary: "Makes privileged changes to 802.1X (EAPOL) network login settings for authorized processes, such as the credentials used in system mode."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/EAP8021X.framework/Resources/eapolcfg_auth"
kind: daemon
launchd_labels: ["com.apple.eapolcfg_auth"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# eapolcfg\_auth

Makes privileged changes to 802.1X (EAPOL) network login settings for authorized processes, such as the credentials used in system mode.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | 802.1X network authentication, Enterprise Wi-Fi and wired Ethernet login in system mode |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about eapolcfg\_auth](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eapolcfg_auth%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eapolcfg_auth%3A%20&process=eapolcfg_auth) |

## What it does

launchd starts this root daemon on demand, and Apple's published source shows it checks the caller against the system.preferences authorization right before acting. It can set an identity, set or remove a name and password, or check whether a password is stored, all in the system domain.

**History.** Apple's source file lists its initial revision as February 22, 2010.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.eapolcfg_auth"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/EAP8021X.framework/Resources/eapolcfg_auth`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that rely on it to set, remove or check system domain 802.1X credentials would probably fail to do so. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/eap8021x/main/eapolcfg_auth.tproj/eapolcfg_auth.c))

## Why it gets busy

- A process asks it to set, remove or check system domain 802.1X credentials. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/eap8021x/main/eapolcfg_auth.tproj/eapolcfg_auth.c))

**Normal or not?** Usually absent: in Apple's published source, it exits after a 15-second interval with no request.

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.eapolcfg_auth`.
- **Network:** None seen in Apple's published source; local processes reach it through a Mach service.

## launchd jobs

- `com.apple.eapolcfg_auth` (daemon): `/System/Library/LaunchDaemons/com.apple.eapolcfg_auth.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [eapolcfg\_auth.c](https://raw.githubusercontent.com/apple-oss-distributions/eap8021x/main/eapolcfg_auth.tproj/eapolcfg_auth.c) (Apple open source on GitHub): Apple's source code shows each request, the authorization check and the idle exit.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- Its files on disk

## Discuss eapolcfg\_auth

Seen it use too much CPU, or know what is missing here? [Open an issue about eapolcfg\_auth](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eapolcfg_auth%3A%20&process=eapolcfg_auth) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eapolcfg_auth%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/eapolcfg_auth.md)
