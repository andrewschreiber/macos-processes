---
name: "coreduetd"
summary: "Probably the main CoreDuet daemon, which collects Mac and app usage data so macOS can make suggestions and time its work."
summary_basis: inferred
path: "/usr/libexec/coreduetd"
kind: daemon
launchd_labels: ["com.apple.coreduetd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coreduetd

Probably the main CoreDuet daemon, which collects Mac and app usage data so macOS can make suggestions and time its work.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | Siri Suggestions, People suggestions, Calendar and Reminders suggestions, FaceTime, Handoff |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about coreduetd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreduetd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreduetd%3A%20&process=coreduetd) |

## What it does

It runs as root from system start and offers two main services, named knowledge and people. Apple has no man page for it, and Howard Oakley writes that nobody outside Apple knows much about how CoreDuet works.

**History.** A forensic researcher reports that the contact database, interactionC.db, came to the Mac with macOS 10.15. Belkasoft reports that most knowledgeC.db data moved to Biome starting with macOS 13.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreduetd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/coreduetd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1.26 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 4 to 4.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.coreduetd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably suggestions of people for Calendar, Reminders and FaceTime, whose request services are in its launchd job. (inferred)
- Handoff, according to one Mac writer. ([reported](https://www.sir-apfelot.de/was-ist-coreduetd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-58457/))

## Why it gets busy

- A short burst of requests just after startup can raise CPU use for a while. ([reported](https://www.sir-apfelot.de/was-ist-coreduetd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-58457/))

**Normal or not?** One Mac writer says high CPU use right after startup is temporary; use that continues long after does not fit that pattern.

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`.
- **Entitlements:** 57, among them private user data (4), protected system storage (2), kernel and hardware (3), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.coreduetd.knowledge`, `com.apple.coreduetd.people`, `com.apple.corespotlight.receiver.coreduet`.
- **Network:** Its entitlements allow iCloud (CloudKit), Apple push notifications, Apple's device messaging service (IDS) and links to nearby devices, probably to sync data between a user's devices. No source lists its servers.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.healthkit`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.proactivepredictions`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware:** `com.apple.private.kernel.override-cpumon`, `com.apple.private.kernel.system-override`, `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.ids.nearby`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `application-identifier`, `com.apple.CallHistory.sync.allow`, `com.apple.CommCenter.fine-grained`, `com.apple.CompanionLink`, `com.apple.Contacts.database-allow`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.application-identifier`, `com.apple.backboard.client`, `com.apple.backboardd.lastUserEventTime`, `com.apple.bulletinboard.observer`, `com.apple.callkit`, `com.apple.companionappd.connect.allow`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.healthkit`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.gizmoappd.appmanager.allow`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.notify.root_access`, `com.apple.private.CallHistory.read`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.receiver`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.imcore.spi.database-access`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.rapport.people`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.sharing.DeviceDiscovery`, `com.apple.symptom_analytics.query`, `com.apple.symptom_analytics.refresh`, `com.apple.wifi.manager-access`

</details>

## Files

- `/private/var/db/CoreDuet/Knowledge/knowledgeC.db`: System database of app and device activity, typically about one month. Since macOS 13 most of this data goes to Biome. ([source](https://belkasoft.com/knowledgec-database-forensics-with-belkasoft))
- `~/Library/Application Support/Knowledge/knowledgeC.db`: Per-user knowledge database. The sources do not say which process writes it. ([source](https://belkasoft.com/knowledgec-database-forensics-with-belkasoft))
- `/private/var/db/CoreDuet/People/interactionC.db`: Database of recent contact interactions, listed by forensic guides in the People folder. ([source](https://www.sentinelone.com/labs/macos-incident-response-part-2-user-data-activity-and-behavior/))

## launchd jobs

- `com.apple.coreduetd` (daemon): `/System/Library/LaunchDaemons/com.apple.coreduetd.plist`

## Security history

- [CVE-2023-23530](https://support.apple.com/106328), fixed in macOS Ventura 13.2: An app may be able to execute arbitrary code out of its sandbox or with certain elevated privileges. Apple names the component Foundation, not this process.
- [CVE-2023-23531](https://support.apple.com/106328), fixed in macOS Ventura 13.2: An app may be able to execute arbitrary code out of its sandbox or with certain elevated privileges. Apple names the component Foundation, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple iOS and macOS Impacted by New Bugs Bypassing Code Signing](https://cyberinsider.com/apple-ios-and-macos-impacted-by-new-bugs-bypassing-code-signing/) (CyberInsider, 2023-02-23): Explains the 2023 bug class first found in this process and the macOS version that fixed it.
2. [Socially Distant but Still Interacting! New and Improved Updates to macOS/iOS CoreDuet interactionC.db APOLLO Modules](https://www.mac4n6.com/blog/2020/6/21/socially-distant-but-still-interacting-new-and-improved-updates-to-macosios-coreduet-interactioncdb-apollo-modules) (mac4n6, 2020-06-21): Shows which contact interactions the people database records, and from which apps.
3. [KnowledgeC Database Forensics: A Comprehensive Guide](https://belkasoft.com/knowledgec-database-forensics-with-belkasoft) (Belkasoft): Covers the knowledge database's contents and the move to Biome. The vendor sells forensic tools.

## Not known yet

- A supported way to turn it off
- Fixes specific to this process

## Discuss coreduetd

Seen it use too much CPU, or know what is missing here? [Open an issue about coreduetd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreduetd%3A%20&process=coreduetd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreduetd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coreduetd.md)
