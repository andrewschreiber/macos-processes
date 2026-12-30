---
name: "ciphermld"
summary: "Runs Private Information Retrieval (PIR) and Private Encrypted Compute (PEC) lookups, which query a server without revealing the question to it."
summary_basis: documented
path: "/usr/libexec/ciphermld"
kind: agent
launchd_labels: ["com.apple.ciphermld"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ciphermld

Runs Private Information Retrieval (PIR) and Private Encrypted Compute (PEC) lookups, which query a server without revealing the question to it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | URL filters from apps such as AdGuard Mini, Live Caller ID Lookup (seen in iOS logs) |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about ciphermld](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ciphermld%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ciphermld%3A%20&process=ciphermld) |

## What it does

This per-user launchd agent uses Apple's CipherML framework, and its man page says users should not launch it by hand. Apple says Enhanced Visual Search in Photos also uses encrypted lookups, but no source found names ciphermld as the process behind it.

**History.** The man page, dated February 9, 2023, says ciphermld first appeared in macOS 14.0. The same page is also in a published set of macOS 13.6.5 manual pages.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ciphermld"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ciphermld`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.26 s in the first hour after startup |
| Wakeups, idle desktop | 55 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably URL filters that need a PIR server lookup; their fail closed setting determines whether undecided URLs are blocked or allowed. ([inferred](https://support.apple.com/guide/deployment/depcbacfcb0e/web))

## Why it gets busy

- An app with a URL filter is turned on. A user log shows ciphermld trying to prefetch tokens for AdGuard Mini. ([reported](https://github.com/apple/pir-service-example/issues/186))
- Probably many page loads with a URL filter on. Apple says a URL matching the on-device prefilter leads to an encrypted server query. ([inferred](https://developer.apple.com/videos/play/wwdc2025/234/))

## What it can reach

- **Entitlements:** 20, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.ciphermld`.
- **Network:** It has the network client entitlement. Apple says encrypted URL filter queries reach the provider's PIR server through an Oblivious HTTP relay hosted by Apple.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CipherMLService.allow`, `com.apple.application-identifier`, `com.apple.developer.default-data-protection`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.pegasus.context`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `com.apple.security.application-groups`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.daemon-container`, `com.apple.security.ts.tmpdir`, `fairplay-client`, `platform-application`

</details>

## Files

- `~/Library/Caches/com.apple.ciphermld/`: Cache folder named in ciphermld's iOS 18 entitlements; not confirmed on macOS. ([source](https://newosxbook.com/ent.php?osVer=iOS18&exec=ciphermld))

## Management profile keys

- `Enable URL filter (Web content filter configuration, name as shown in Apple's deployment guide)`: Turns on system URL request filtering, which uses PIR lookups; it is not a switch for ciphermld itself. ([source](https://support.apple.com/guide/deployment/depcbacfcb0e/web))
- `Private information retrieval server settings (URL filter parameters)`: Sets the URL filter's PIR server URL and Privacy Pass issuer URL. ([source](https://support.apple.com/guide/deployment/depcbacfcb0e/web))
- `URL filter fail closed (URL filter parameters)`: When on, blocks URLs if the filter cannot decide, for example when the PIR server cannot be reached; when off, allows them. ([source](https://support.apple.com/guide/deployment/depcbacfcb0e/web))

## launchd jobs

- `com.apple.ciphermld` (agent): `/System/Library/LaunchAgents/com.apple.ciphermld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Live Caller ID Lookup: privacy proxy not provisioned for production bundle id, Issue \#162](https://github.com/apple/pir-service-example/issues/162) (GitHub, 2026-08-25): For developers: why ciphermld logs an offline error on iOS until Apple finishes onboarding the app.
2. [Any user error if I'm getting a \`serverSetupIncomplete\` result? Issue \#186](https://github.com/apple/pir-service-example/issues/186) (GitHub, 2026-10-20): Mac user reports a URL filter that will not turn on in macOS 27, with ciphermld logs; no fix given.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss ciphermld

Seen it use too much CPU, or know what is missing here? [Open an issue about ciphermld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ciphermld%3A%20&process=ciphermld) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ciphermld%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ciphermld.md)
