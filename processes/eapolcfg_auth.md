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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/eapolcfg_auth)

## Why it gets busy

- A process asks it to set, remove or check system domain 802.1X credentials. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/eap8021x/main/eapolcfg_auth.tproj/eapolcfg_auth.c), documented)

**Normal or not?** Usually absent: in Apple's published source, it exits after a 15-second interval with no request.

## Is eapolcfg\_auth a virus?

The genuine eapolcfg\_auth is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.eapolcfg_auth"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/EAP8021X.framework/Resources/eapolcfg_auth`.

## Can I disable eapolcfg\_auth?

- Apps that rely on it to set, remove or check system domain 802.1X credentials would probably fail to do so. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/eap8021x/main/eapolcfg_auth.tproj/eapolcfg_auth.c), inferred)

## What does eapolcfg\_auth do?

launchd starts this root daemon on demand, and Apple's published source shows it checks the caller against the system.preferences authorization right before acting. It can set an identity, set or remove a name and password, or check whether a password is stored, all in the system domain.

**Starts.** On demand.

**Connected with.** 802.1X network authentication, Enterprise Wi-Fi and wired Ethernet login in system mode.

**History.** Apple's source file lists its initial revision as February 22, 2010.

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
- **Mach services:** `com.apple.eapolcfg_auth`.
- **Network:** None seen in Apple's published source; local processes reach it through a Mach service.

## launchd jobs

- `com.apple.eapolcfg_auth` (daemon): `/System/Library/LaunchDaemons/com.apple.eapolcfg_auth.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [eapolcfg\_auth.c](https://raw.githubusercontent.com/apple-oss-distributions/eap8021x/main/eapolcfg_auth.tproj/eapolcfg_auth.c) (Apple open source on GitHub): Apple's source code shows each request, the authorization check and the idle exit.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about eapolcfg\_auth](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eapolcfg_auth%3A%20&process=eapolcfg_auth) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eapolcfg_auth%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
