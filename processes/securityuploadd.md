---
name: "securityuploadd"
summary: "Uploads analytics about the keychain, its syncing and related security features to Apple, after checking the Mac's analytics sharing settings."
summary_basis: documented
path: "/usr/libexec/securityuploadd"
kind: agent
launchd_labels: ["com.apple.securityuploadd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# securityuploadd

Uploads analytics about the keychain, its syncing and related security features to Apple, after checking the Mac's analytics sharing settings.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Keychain, iCloud Keychain syncing, Analytics & Improvements settings, Share Mac Analytics, Share iCloud Analytics |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about securityuploadd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22securityuploadd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=securityuploadd%3A%20&process=securityuploadd) |

## What it does

Apple split it out from the main keychain daemons so that they do not need network access. In Apple's published source, its metrics also cover cloud services, certificate trust, networking and transparency.

**History.** The man page is dated October 10, 2017. Users in Apple's forum asked about it after upgrading to macOS High Sierra.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.securityuploadd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/securityuploadd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Keychain and security analytics from this Mac probably do not reach Apple. The man page describes no role in storing or syncing keychain items. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements: turn off Share Mac Analytics and Share iCloud Analytics

## Why it gets busy

- A periodic upload is due, by default every three days for customers and every day for beta seed builds, per the published source. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/supd.m))
- A client process connects, or its scheduled background activity starts it. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/main.m))

**Normal or not?** Short, occasional runs are expected. The published source says client activity launches it and it should not sit idle; about five seconds after launch, it asks to exit once its work is done.

## What you can do

- To limit its uploads, turn off analytics sharing for both the Mac and iCloud. In the published source, each metrics client requires one of these consents. **Risk:** Apple may also stop getting other analytics. The process can still launch. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/supd.m))

## What it can reach

- **Entitlements:** 8, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.securityuploadd`.
- **Network:** It fetches an upload configuration from an Apple server, which can tell it not to send, then posts metrics as JSON. After the High Sierra upgrade, a user in Apple's forum reported Little Snitch alerts for connections to xp.apple.com.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.private`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ckks`, `com.apple.private.osanalytics.defaults.allow`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Keychains/<UUID>/Analytics/`: Keychain analytics folder, which the sandbox profile lets it read and write. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/com.apple.securityuploadd.sb))
- `~/Library/Application Support/com.apple.ProtectedCloudStorage/PCSAnalytics.db`: Analytics database for the pcs client. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/supd.m))
- `~/Library/Caches/com.apple.securityuploadd`: Its cache folder, which the sandbox profile lets it read and write. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/com.apple.securityuploadd.sb))

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: If false, the Mac does not automatically submit diagnostic reports to Apple. Apple's text does not name this process. The published source checks the diagnostic submission setting for its device analytics. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.securityuploadd` (agent): `/System/Library/LaunchAgents/com.apple.securityuploadd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [supd.m, Apple Security project source](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/supd.m) (GitHub (apple-oss-distributions)): Shows the metrics groups, their required consents, the upload intervals and the server's off switch.
2. [securityuploadd(8)](https://keith.github.io/xcode-man-pages/securityuploadd.8.html) (keith.github.io, 2017-10-10): A readable copy of Apple's man page, with the reason for the separate process.
3. [com.apple.securityuploadd.sb, sandbox profile](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/supd/com.apple.securityuploadd.sb) (GitHub (apple-oss-distributions)): Lists the files, preference domains and services it may use.

## Not known yet

- Result of removing it

## Discuss securityuploadd

Seen it use too much CPU, or know what is missing here? [Open an issue about securityuploadd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=securityuploadd%3A%20&process=securityuploadd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22securityuploadd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/securityuploadd.md)
