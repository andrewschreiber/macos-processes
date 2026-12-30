---
name: "appstored"
summary: "The App Store support daemon. It does much of the work when Mac App Store apps are downloaded, installed, and updated."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AppStoreDaemon.framework/Support/appstored"
kind: daemon
launchd_labels: ["com.apple.appstored"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appstored

The App Store support daemon. It does much of the work when Mac App Store apps are downloaded, installed, and updated.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_appstore

[Web page with charts](https://usesour.com/docs/macos/appstored)

## Why it gets busy

- An App Store app is being downloaded, installed, or updated. Installing can sometimes take more than half an hour. ([eclecticlight.co](https://eclecticlight.co/2021/04/30/how-to-get-the-best-out-of-the-app-store/), reported)
- Large repeated background downloads. One user on macOS 11.5.2 estimated about 250 GB in ten days with automatic updates off. No cause was confirmed. ([discussions.apple.com](https://web.archive.org/web/20261116111126/https://discussions.apple.com/thread/253126528), reported, not rechecked)
- Background downloads on a metered connection. One user of a company-managed laptop reported 24 GB. ([discussions.apple.com](https://web.archive.org/web/20261116104549/https://discussions.apple.com/thread/253743988), reported, not rechecked)

**Normal or not?** Activity during an App Store download or update is expected. Up to about 80% progress it is downloading, and slowness usually points to the connection; after that it is installing.

## What you can do

- In the App Store, go to Updates, press Command-R to show pending updates, and install them one at a time. **Risk:** Uses data; avoid on a metered connection. ([eclecticlight.co](https://eclecticlight.co/2021/04/30/how-to-get-the-best-out-of-the-app-store/), reported)
- During a stuck update, see which stage fails by running this in Terminal: log stream --predicate 'subsystem == "com.apple.appstored"' **Risk:** Read only. Output can be long and may include app names or account details, so review it before sharing. ([eclecticlight.co](https://eclecticlight.co/2021/04/30/how-to-get-the-best-out-of-the-app-store/), reported)
- To stop unattended app updates, turn off App Store \> Settings \> Automatic Updates. **Risk:** Apps miss security fixes until you update them yourself. ([support.apple.com](https://support.apple.com/guide/app-store/mchlp2257/mac), documented)
- If several Macs share an Apple ID, run a local Content Caching server so that App Store updates download only once. **Risk:** The host Mac uses disk space and must stay available. ([eclecticlight.co](https://eclecticlight.co/2021/04/30/how-to-get-the-best-out-of-the-app-store/), reported)

## Is appstored a virus?

The genuine appstored is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appstored"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppStoreDaemon.framework/Support/appstored`.

## Can I disable appstored?

- App Store downloads, installs, and updates would probably fail or stall. (inferred)
- App Store apps deployed through device management would probably not install. (inferred)

**Supported way to turn it off.** App Store \> Settings \> Automatic Updates. This turns off only automatic app updates, not the daemon.

**`launchctl disable`** (`com.apple.appstored`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does appstored do?

It runs system-wide as the \_appstore user, starts at load, and has entitlements that also cover managed app installation and FairPlay. A 2021 Eclectic Light log study shows it creating a temporary folder, fetching a preflight package, checking that the app is not running, and moving the new version into place.

**Starts.** At startup.

**Connected with.** App Store app, Automatic updates of App Store apps, Automatic download of apps purchased on other devices, App Store apps installed by an organization (MDM).

**History.** The man page is dated March 1, 2018.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 0.3 s in the first hour after startup |
| Wakeups, idle desktop | 269 in 30 minutes |
| Memory, login screen | 4.2 to 4.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 49, among them protected system storage (1), security controls (1), credentials and keys (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.appstored.xpc`.
- **Network:** It downloads app packages from the App Store or a local Content Caching server. Apple lists \*.itunes.apple.com, \*.apps.apple.com, and \*.mzstatic.com for store content such as apps, but does not name this process.

<details><summary>All 49 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.installcoordinationd`

**Security controls**

- `com.apple.private.security.bootpolicy.readonly`

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `adi-client`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.lsapplicationproxy.deviceidentifierforvendor`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.info`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKey`
- `com.apple.private.OAHSoftwareUpdate`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applemediaservices`
- `com.apple.private.coreservices.canUseDeviceEncryptionService`
- `com.apple.private.launchservices.cansetapplicationstrusted`
- `com.apple.private.managedclient.managedapps.install`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.nsurlsession.set-task-priority`
- `com.apple.private.security.app-install`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.store.privileged.odr`
- `com.apple.private.store.privileged.task`
- `com.apple.private.system_installd.connection`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.hardened-process.checked-allocations.enforce-checked-pointer-arithmetic-overflow`
- `com.apple.security.hardened-process.dyld-ro`
- `com.apple.security.hardened-process.enhanced-security-version-string`
- `com.apple.security.hardened-process.hardened-heap`
- `com.apple.security.hardened-process.platform-restrictions`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.symptom_analytics.query`
- `com.apple.usermanagerd.persona.fetch`
- `fairplay-client`

</details>

## Files

- `/var/folders/`: Each update gets a temporary download folder below this path, deleted at the end. ([source](https://eclecticlight.co/2021/04/30/how-to-get-the-best-out-of-the-app-store/))

## Management profile keys

- `com.apple.SoftwareUpdate: AutomaticallyInstallAppUpdates`: If false, deselects and locks "Install app updates from the App Store". Deprecated in macOS 26 and removed in macOS 27. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/softwareupdate.json))
- `com.apple.appstore: restrict-store-softwareupdate-only`: If true, prevents the App Store app from launching; in macOS 10.10 through 10.13 it restricted installs to software updates. Apple does not mention the daemon. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/appstore.json))
- `com.apple.appstore: restrict-store-disable-app-adoption`: If true, disables app adoption by users. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/appstore.json))

## launchd jobs

- `com.apple.appstored` (daemon): `/System/Library/LaunchDaemons/com.apple.appstored.plist`

## Security history

- [CVE-2026-86888](https://support.apple.com/149035), fixed in macOS 27: A local app may be able to read a persistent account identifier. Apple does not name this process. Apple names the component App Store, not this process.
- [CVE-2026-43801](https://support.apple.com/en-us/128071), fixed in macOS 15.7.8: An app may be able to access sensitive user data. Apple does not name this process. Apple names the component App Store, not this process.

## Discussion elsewhere

1. [How to get the best out of the App Store](https://eclecticlight.co/2021/04/30/how-to-get-the-best-out-of-the-app-store/) (The Eclectic Light Company, 2021-04-30): Walks through each update stage in the log and shows where failures happen.
2. [appstored process downloading crazy amounts of data even when AppStore app is not running](https://web.archive.org/web/20261116111126/https://discussions.apple.com/thread/253126528) (Apple Community, 2021, archived copy): User report of heavy background downloads on macOS 11.5.2, closed without a confirmed fix.
3. [appstored downloading a lot of data in the background in metered connections](https://web.archive.org/web/20261116104549/https://discussions.apple.com/thread/253743988) (Apple Community, archived copy): Report of 24 GB used on a company-managed laptop over a metered connection.

## What is missing

Do you know more, or did you see it misbehave? [Open an issue about appstored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appstored%3A%20&process=appstored) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appstored%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
