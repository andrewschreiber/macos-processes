---
name: "progressd"
summary: "Syncs ClassKit school data (classes, members, student handouts, progress) between student and teacher Managed Apple Accounts."
summary_basis: documented
path: "/System/Library/Frameworks/ClassKit.framework/Versions/A/progressd"
kind: agent
launchd_labels: ["com.apple.progressd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# progressd

Syncs ClassKit school data (classes, members, student handouts, progress) between student and teacher Managed Apple Accounts.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Schoolwork, ClassKit-enabled educational apps, Managed Apple Accounts, Apple School Manager |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about progressd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22progressd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=progressd%3A%20&process=progressd) |

## What it does

ClassKit lets educational apps publish activities that teachers can assign in Apple's Schoolwork app, and report student progress on them. The process is a launchd agent that runs as the logged-in user, not as root.

**History.** The man page is dated September 24, 2018. Apple lists the ClassKit framework as available to Mac developers from macOS 11.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.progressd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ClassKit.framework/Versions/A/progressd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- ClassKit sync on this Mac would probably stop, because the man page gives this job to progressd. (inferred)

**Supported way to turn it off.** Schools only, for progress data only: Apple School Manager \> Access Management \> Apple Services \> Privacy & Security \> Student Progress Data in Schoolwork. Apple does not say this stops the process.

## Why it gets busy

- Probably syncing school data for a Managed Apple Account. No public report of high resource use was found. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, iCloud files.
- **Entitlements:** 41, among them private user data (1), protected system storage (1), kernel and hardware (1), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** `com.apple.progressd`, `com.apple.progressd.aps`.
- **Network:** Apple says ClassKit devices communicate through iCloud. CloudKit and Apple push entitlements suggest it probably syncs through CloudKit and gets push notifications. No source found lists its exact hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.ClassKit`

**Kernel and hardware:** `com.apple.private.iokit.interactive-push`

**Network and iCloud:** `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.customAccounts`, `com.apple.private.cloudkit.explicitCodeOperationURL`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.network.socket-delegate`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.developer.default-data-protection`, `com.apple.developer.ubiquity-container-identifiers`, `com.apple.duet.activityscheduler.allow`, `com.apple.managedconfiguration.profiled-access`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.biome.read-only`, `com.apple.private.clouddocs.sharing-proxy`, `com.apple.private.clouddocs.sharing.private-interface`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.critical-wake-push`, `com.apple.private.dark-wake-push`, `com.apple.private.push-to-wake`, `com.apple.private.secure-apsclientv2`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.xpc.domain-extension.proxy`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.usermanagerd.persona.background`, `com.apple.usermanagerd.persona.fetch`, `fairplay-client`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.progressd` (agent): `/System/Library/LaunchAgents/com.apple.progressd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix(delivery): exempt sealed macOS system daemons from the worker-stall process guard](https://github.com/maba-pag/owlbear/pull/411) (GitHub, 2026-10-07): Shows a developer tool stalled because progressd refuses open-file inspection, even by its owner, and launchd relaunches it on demand.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss progressd

Seen it use too much CPU, or know what is missing here? [Open an issue about progressd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=progressd%3A%20&process=progressd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22progressd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/progressd.md)
