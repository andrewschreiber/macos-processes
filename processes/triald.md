---
name: "triald"
summary: "Agent for Trial, an undocumented Apple service that reportedly fetches experiments and machine learning updates for features like Siri and photo analysis."
summary_basis: reported
path: "/usr/libexec/triald"
kind: agent
launchd_labels: ["com.apple.triald"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# triald

Agent for Trial, an undocumented Apple service that reportedly fetches experiments and machine learning updates for features like Siri and photo analysis.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/triald)

## Why is triald using so much CPU?

- Daily maintenance, including asset store cleanup in ~/Library/Trial, seen at about 03:30 in 2022 log studies. ([eclecticlight.co](https://eclecticlight.co/2022/04/04/digging-deeper-into-trial-using-mints/), reported)
- High CPU use reported by one macOS Monterey user in March 2022, with no confirmed cause. ([talk.tidbits.com](https://talk.tidbits.com/t/does-anyone-know-what-the-process-triald-actually-does/18556), reported)
- Very many small items in ~/Library/Trial. One lightly used Mac had over 300,000, many possibly symbolic links. ([eclecticlight.co](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/), reported)

**Normal or not?** Reports from 2022 describe quiet background work, with the main maintenance at night. Folder size varies widely between Macs, from a few megabytes to over 1 GB, and can shrink without user action.

## What you can do

- If CPU use stays high, delete Siri and Dictation history in the Siri settings. One Monterey user said this ended the load, at least for a time. **Risk:** Removes the history Apple keeps for this device; the benefit rests on one report. ([talk.tidbits.com](https://talk.tidbits.com/t/does-anyone-know-what-the-process-triald-actually-does/18556), reported)
- Turn off Siri in System Settings. Some users saw less load, others saw no change. **Risk:** Siri stops working, triald stays on, and existing files in ~/Library/Trial may remain. ([osxdaily.com](https://osxdaily.com/2022/06/19/triald-process-using-high-cpu-on-mac-whats-going-on), reported)
- If the folder fills backups, exclude ~/Library/Trial from Time Machine. **Risk:** Not backed up; Oakley considers old experiment data of little use after a restore. ([eclecticlight.co](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/), reported)

## Is triald a virus?

The genuine triald is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.triald"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/triald`.

## Can I disable triald?

- Features such as Siri would probably stop getting updated models and experiment settings through Trial. (inferred)
- Play Next in Music appeared to break for one user who emptied and locked ~/Library/Trial. ([eclecticlight.co](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/), reported)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does triald do?

Howard Oakley of The Eclectic Light Company concluded from its logs that Trial appears to deploy new and updated models outside normal macOS updates. launchd starts it as the logged-in user; Apple has no man page for it, and what it sends back to Apple is not publicly known.

**Starts.** On demand.

**Connected with.** Siri, Photos image analysis, Visual Look Up, Live Text, Spotlight and Safari search ranking.

**History.** Trial first appeared in macOS 11 Big Sur (version 1.0, build 174.4 in 11.0.1). Many users first noticed triald in macOS Monterey 12.3, with build 292.18.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0.12 s in 30 minutes, 3.33 s in the first hour after startup |
| Wakeups, idle desktop | 10 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 51, among them private user data (1), protected system storage (1), credentials and keys (3), kernel and hardware (2), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.aps.triald`, `com.apple.trial.status`, `com.apple.triald.cache-delete`.
- **Network:** Reported to use Apple's CloudKit to get experiments and apparently to upload data. Its entitlements also allow outgoing connections and Apple push notifications. No source found lists the exact hosts.

<details><summary>All 51 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.triald`

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.kernel.global-proc-info`
- `com.apple.private.kernel.read-write-trial-experiment-factors`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemService`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.TrialArchivingService.internal`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.assistant.settings`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.geoservices.experiments.bucket-id.read`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.managedconfiguration.profiled.configurationprofiles`
- `com.apple.managedconfiguration.profiled.profile-list-read`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.CacheDelete`
- `com.apple.private.DeviceIdentity.access`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.biome.opt-out.BiomeLibraryInternal.linkage`
- `com.apple.private.biome.read-only`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.mobileactivationd.attestation`
- `com.apple.private.osanalytics.defaults.allow`
- `com.apple.private.write-kr-experiment-factors`
- `com.apple.private.xpc.launchd.allowed-manage-trial-factors`
- `com.apple.proactive.eventtracker`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.system-groups`
- `com.apple.triald.system.from-agent`
- `platform-application`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/Trial`: Root folder, which comes back after deletion. In 2022 it was not in the standard Time Machine exclusions. ([source](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/))
- `~/Library/Trial/v6/trialdb.db`: SQLite database, as seen on macOS Monterey. The version folder may differ on newer systems. ([source](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/))
- `~/Library/Trial/v6/AssetStore`: Downloaded assets, cleaned up by scheduled maintenance. Path as seen on macOS Monterey. ([source](https://eclecticlight.co/2022/04/04/digging-deeper-into-trial-using-mints/))

## launchd jobs

- `com.apple.triald` (agent): `/System/Library/LaunchAgents/com.apple.triald.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [What is triald and why is it taking so much disk space?](https://eclecticlight.co/2022/03/31/what-is-triald-and-why-is-it-taking-so-much-disk-space/) (The Eclectic Light Company, 2022-03-31): Studies the service, its folder and daily schedule; reader comments cover the database and backups.
2. [Digging deeper into Trial using Mints](https://eclecticlight.co/2022/04/04/digging-deeper-into-trial-using-mints/) (The Eclectic Light Company, 2022-04-04): Shows 24 hours of Trial in the unified log and which features call it.
3. [triald Process Using High CPU on Mac, What's Going On?](https://osxdaily.com/2022/06/19/triald-process-using-high-cpu-on-mac-whats-going-on) (OSXDaily, 2022-06-19): Collects workarounds such as turning off Siri, with mixed results and reader comments on what helped.
4. [Does anyone know what the process triald actually does?](https://talk.tidbits.com/t/does-anyone-know-what-the-process-triald-actually-does/18556) (TidBITS Talk, 2022-03-27): One user reports high CPU use that ended after deleting Siri and Dictation history.
5. [triald is all about Machine Learning](https://eclecticlight.co/2022/04/06/triald-is-all-about-machine-learning/) (The Eclectic Light Company, 2022-04-06): Explains why the author thinks Trial delivers models rather than trains them.

## What is missing

A supported way to turn it off.

Do you know more, or did you see it misbehave? [Open an issue about triald](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=triald%3A%20&process=triald) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22triald%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
