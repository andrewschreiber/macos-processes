---
name: "trustd"
summary: "Checks whether certificates can be trusted, for secure connections and code signature checks by apps and system services."
summary_basis: documented
path: "/usr/libexec/trustd"
kind: daemon and agent
launchd_labels: ["com.apple.trustd.agent","com.apple.trustd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# trustd

Checks whether certificates can be trusted, for secure connections and code signature checks by apps and system services.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, \_trustd |
| Starts | On demand |
| Connected with | Opening apps signed with a Developer ID, HTTPS and other TLS connections, Certificate trust settings in Keychain Access, Code signature checks |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about trustd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22trustd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=trustd%3A%20&process=trustd) |

## What it does

It runs as a system daemon under the \_trustd account and as an agent for the logged-in user, so more than one copy is expected. Reports from 2020 also show it checking the status of Developer ID certificates when apps launch, while syspolicyd checks notarization.

**History.** In November 2020 a slow Apple OCSP server made many Mac apps hang at launch, and reports traced the stall to trustd. The valid.sqlite3 database was reported in /Library/Keychains/crls on macOS 10.14 and 10.15, and in /private/var/protected/trustd on macOS 11.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.trustd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/trustd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 16.8 MB in 3 copies |
| CPU time, idle desktop | 0.92 s in 30 minutes, 9.18 s in the first hour after startup |
| Wakeups, idle desktop | 236 in 30 minutes |
| Started by launchd | 7 times in the first hour |
| Memory, login screen | 7.1 to 8.1 MB in up to 2 copies (4 runs) |
| CPU time, minimal VM image | 0.46 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Processes get no answer on certificates, so secure connections and signature checks can fail or stall. (inferred)
- App launches can hang when its online checks stall, as in November 2020, when ocsp.apple.com was reachable but very slow. ([reported](https://mjtsai.com/blog/2020/11/13/apple-server-outage-makes-mac-apps-hang-on-launch))

## Why it gets busy

- It processes certificate revocation data. In 2021 a developer saw CPU use jump right after nsurlsessiond connected to valid.apple.com. He suspected bad data from Apple, which was not confirmed. ([reported](https://lapcatsoftware.com/articles/trustd.html))
- An app with a broken code signature is open. Two Codex desktop app users reported high CPU in trustd and syspolicyd in June 2026. ([reported](https://github.com/openai/codex/issues/28583))

## What you can do

- If syspolicyd is also busy, check the open app with codesign --verify, then quit it and see if trustd settles. **Risk:** Low; the check only reads the app. Save your work before quitting. The source report found no lasting fix. ([inferred](https://github.com/openai/codex/issues/28583))
- For CPU use that stays high, one developer renamed the valid.sqlite3 files on the main volume from macOS Recovery; macOS recreated them after the restart. **Risk:** Changes protected system data, so have a backup. Reported on macOS 11.3.1 and 10.14.6, not on current versions. In Recovery it is easy to pick the wrong volume. ([reported](https://lapcatsoftware.com/articles/trustd.html))

## What it can reach

- **Entitlements:** 18, among them private user data (1), protected system storage (3), security controls (1), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.trustd.agent`, `com.apple.trustd`.
- **Network:** For certificate validation, Apple lists ocsp.apple.com, ocsp2.apple.com, crl.apple.com, certs.apple.com, valid.apple.com and DigiCert hosts. Reports show trustd contacting ocsp.apple.com and crl.apple.com, and nsurlsessiond connecting to valid.apple.com.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`, `com.apple.private.security.storage.trustd`, `com.apple.private.security.storage.trustd-private`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `com.apple.private.keychain.certificates`

**Network and iCloud:** `com.apple.private.network.delegation-whitelist`, `com.apple.private.network.socket-delegate`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.cloudtelemetry`, `com.apple.private.necp.match`, `com.apple.private.trustd.FileHelp`, `com.apple.validUpdater.acccess`

</details>

## Files

- `/private/var/protected/trustd/`: Holds the valid.sqlite3 certificate database. Reported on macOS 11 Big Sur. ([source](https://lapcatsoftware.com/articles/trustd.html))
- `/Library/Keychains/crls/`: Older valid.sqlite3 location, reported on macOS 10.14 and 10.15. ([source](https://lapcatsoftware.com/articles/trustd.html))

## Management profile keys

- `com.apple.security.certificatetransparency: DisabledForDomains`: Turns off Certificate Transparency enforcement for listed domains; a leading period covers subdomains. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/certificatetransparency.json))
- `com.apple.security.certificatetransparency: DisabledForCerts`: Turns off Certificate Transparency enforcement for certificates matching the listed public key hashes. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/certificatetransparency.json))

## launchd jobs

- `com.apple.trustd.agent` (agent), session: Aqua, Background, CryptexContainer, LoginWindow: `/System/Library/LaunchAgents/com.apple.trustd.agent.plist`
- `com.apple.trustd` (daemon): `/System/Library/LaunchDaemons/com.apple.trustd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mac trustd high CPU](https://lapcatsoftware.com/articles/trustd.html) (lapcatsoftware.com, 2021-05-11): A developer traces a CPU spike and lists the macOS versions he tested.
2. [Apple Server Outage Makes Mac Apps Hang on Launch](https://mjtsai.com/blog/2020/11/13/apple-server-outage-makes-mac-apps-hang-on-launch) (mjtsai.com, 2020-11-13): Expert comments on the 2020 outage, including what trustd does and does not send to Apple.
3. [High CPU Use From trustd](https://mjtsai.com/blog/2021/08/24/high-cpu-use-from-trustd) (mjtsai.com, 2021-08-24): Reader comments add file locations by macOS version and one case where the database was not the cause.
4. [macOS Codex Desktop repeatedly invalidates code signature and triggers syspolicyd/trustd high CPU](https://github.com/openai/codex/issues/28583) (github.com, 2026-06-16): Shows codesign and spctl results beside the CPU load. A second user also reports high CPU with the app open.
5. [AMFI: checking file integrity on your Mac](https://eclecticlight.co/2018/12/29/amfi-checking-file-integrity-on-your-mac/) (eclecticlight.co, 2018-12-29): Explains how amfid and trustd work together when macOS checks code.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss trustd

Seen it use too much CPU, or know what is missing here? [Open an issue about trustd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=trustd%3A%20&process=trustd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22trustd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/trustd.md)
