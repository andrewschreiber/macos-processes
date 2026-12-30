---
name: "System Information"
summary: "Shows a report on the Mac's hardware, network connections and installed software, including apps and kernel extensions."
summary_basis: documented
path: "/System/Applications/Utilities/System Information.app/Contents/MacOS/System Information"
kind: agent
launchd_labels: ["com.apple.systemprofiler"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# System Information

Shows a report on the Mac's hardware, network connections and installed software, including apps and kernel extensions.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | System Information app, System Report in System Settings \> General \> About, About This Mac |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about System Information](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22System%20Information%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=System%20Information%3A%20&process=System%20Information) |

## What it does

It opens from System Settings \> General \> About \> System Report, or by holding Option and choosing Apple menu \> System Information. The report can be shortened, printed or saved, and the related command line tool, system\_profiler, is a separate process.

**History.** Apple System Profiler arrived with System 7.6 in 1997 and was later renamed System Profiler. The redesigned System Information replaced it in Mac OS X 10.7 in 2011.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SystemProfiler"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Utilities/System Information.app/Contents/MacOS/System Information`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The System Report view is not available while the app is not running. (inferred)
- The About This Mac window probably does not appear, because it was described as part of this app in Mac OS X 10.7. ([inferred](https://at-web1.www.anandtech.com/show/4485/back-to-the-mac-os-x-107-lion-review/6), not rechecked)

## Why it gets busy

- Opening the Frameworks section, according to one user on macOS Sequoia 15.6. ([reported](https://web.archive.org/web/20261119161433/https://discussions.apple.com/thread/256109286), not rechecked)

**Normal or not?** One user on macOS Sequoia 15.6 reports a spinning wheel for 10 to 20 seconds each time the Frameworks section is opened.

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, calendars, camera, `kTCCServiceFaceID`, photos, sending keyboard and mouse events, reminders, all files (Full Disk Access).
- **Entitlements:** 55, among them private user data (2), security controls (1), credentials and keys (3), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.systemprofiler`.
- **Network:** It can send the report to Apple when the user chooses File \> Send to Apple. Other connections are not known yet.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.location`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.systemService`, `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `adi-client`, `com.apple.Contacts.database-allow`, `com.apple.accounts.appleidauthentication.defaultaccess`, `com.apple.accounts.inactive.fullaccess`, `com.apple.authkit.client.private`, `com.apple.bluetooth.system`, `com.apple.cards.all-access`, `com.apple.developer.extension-host.systeminfoapp`, `com.apple.developer.pass-type-identifiers`, `com.apple.itunesstored.private`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.payment.all-access`, `com.apple.payment.amp-card-enrollment`, `com.apple.payment.card-on-file`, `com.apple.private.AmbientDisplay.messaging`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.WebKit.UnrestrictedApplePay`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.ac`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.bmk.allow`, `com.apple.private.fpsd.client`, `com.apple.private.iaaccounts`, `com.apple.private.in-app-payments`, `com.apple.private.ndoagent`, `com.apple.private.secure-apsclient`, `com.apple.private.secure-apsclientv2`, `com.apple.private.security.no-sandbox`, `com.apple.private.swc.system-app`, `com.apple.security.app-sandbox`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.sandbox`, `com.apple.security.scripting-targets`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.springboard.opensensitiveurl`, `com.apple.symptom_analytics.query`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.systemprofiler` (agent): `/System/Library/LaunchAgents/com.apple.systemprofiler.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Get system information about your Mac](https://support.apple.com/guide/mac-help/syspr35536) (Apple Support): Apple's steps for opening, shortening, printing, saving and sending the report.
2. [Software bug related to the "system info" Mac especially "frameworks" tab](https://web.archive.org/web/20261119161433/https://discussions.apple.com/thread/256109286) (Apple Support Community, archived copy): A user report of stalling on macOS Sequoia 15.6.
3. [A brief history of System Information and Gestalt](https://eclecticlight.co/2024/09/28/a-brief-history-of-system-information-and-gestalt/) (The Eclectic Light Company, 2024-09-28): Traces the app from the classic Mac OS to today.
4. [Mines of information](https://eclecticlight.co/2024/02/03/mines-of-information/) (The Eclectic Light Company, 2024-02-03): Where to find data missing from System Information, including system\_profiler and its localized output.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- Its files on disk

## Discuss System Information

Seen it use too much CPU, or know what is missing here? [Open an issue about System Information](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=System%20Information%3A%20&process=System%20Information) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22System%20Information%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/system-information.md)
