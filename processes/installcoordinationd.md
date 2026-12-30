---
name: "installcoordinationd"
summary: "Probably coordinates app installs and updates, such as App Store ones, tracking progress and starting the install once downloaded."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/InstallCoordination.framework/Support/installcoordinationd"
kind: daemon
launchd_labels: ["com.apple.installcoordinationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# installcoordinationd

Probably coordinates app installs and updates, such as App Store ones, tracking progress and starting the install once downloaded.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_installcoordinationd |
| Starts | Restarted under conditions |
| Connected with | App Store app installs and updates, TestFlight |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about installcoordinationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installcoordinationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installcoordinationd%3A%20&process=installcoordinationd) |

## What it does

Apple has no man page for this daemon. A Mac log from December 2025 shows it handling an App Store update: it tracks download progress, marks the update ready to install, then acquires a "termination assertion" for the app. Its entitlements cover app installation, install notifications and managed app installs. It runs as its own user, \_installcoordinationd, and launchd keeps it alive, so seeing it with no install in progress is expected.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.installcoordinationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/InstallCoordination.framework/Support/installcoordinationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- App Store installs and updates would probably fail or stall. (inferred)
- Managed app installs may also fail, as the daemon holds an entitlement for them. (inferred)

## Why it gets busy

- An App Store app update is downloading or installing, as seen in a Mac log. ([reported](https://developer.apple.com/forums/content/attachment/67e4bfa4-1ab6-44bb-811f-7c8958e082c7))

## What you can do

- If an App Store install fails with "Coordinated install exists with different intent", install pending macOS updates and retry. One affected user said updates and time solved it. **Risk:** May not help; one user's report, no confirmed cause. ([reported](https://community.firecore.com/t/cant-download-update-new-from-mac-app-store/57382))
- If App Store installs still fail, fully remove and reinstall TestFlight, which one user in the same thread said resolved the problem. **Risk:** Test apps may not update while TestFlight is removed. Only one user reported success. ([reported](https://community.firecore.com/t/cant-download-update-new-from-mac-app-store/57382))
- Install the affected app with mas, an App Store command line tool, which two users in the same thread said helped. **Risk:** Third-party software; a workaround that does not fix the cause. ([reported](https://community.firecore.com/t/cant-download-update-new-from-mac-app-store/57382))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 18, among them private user data (1), protected system storage (1), security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.InstallProgress.xpc`, `com.apple.installcoordinationd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.installcoordinationd`

**Security controls:** `com.apple.private.security.syspolicy.package-installation`

**Other:** `application-identifier`, `com.apple.multitasking.termination`, `com.apple.private.CacheDelete`, `com.apple.private.MobileContainerManager.allowed`, `com.apple.private.MobileInstallationHelperService.InstallCoordinationDaemonOpsEnabled`, `com.apple.private.MobileInstallationHelperService.allowed`, `com.apple.private.coreservices.can-send-install-notifications`, `com.apple.private.domain-extension`, `com.apple.private.installcoordinationd.daemon`, `com.apple.private.launchservices.cansetapplicationstrusted`, `com.apple.private.managedclient.managedapps.install`, `com.apple.private.mobileinstall.allowedSPI`, `com.apple.usermanagerd.persona.fetch`, `com.apple.usermanagerd.persona.fetchbundle`, `com.apple.usermanagerd.persona.setbundle`

</details>

## launchd jobs

- `com.apple.installcoordinationd` (daemon): `/System/Library/LaunchDaemons/com.apple.installcoordinationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Log attachment: App Store update of a Mac app](https://developer.apple.com/forums/content/attachment/67e4bfa4-1ab6-44bb-811f-7c8958e082c7) (Apple Developer Forums, 2025-12-02): Raw, step-by-step Mac log of an App Store update.
2. [install: every app fails with IXPlaceholder (IXErrorDomain code=2): MobileInstallationHelperService has no on-disk framework executable](https://github.com/x86sim/x86sim/issues/279) (GitHub, 2026-12-11): Simulator tool bug, not a normal Mac install. Logs show the daemon failing when it cannot reach its helper service.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss installcoordinationd

Seen it use too much CPU, or know what is missing here? [Open an issue about installcoordinationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=installcoordinationd%3A%20&process=installcoordinationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22installcoordinationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/installcoordinationd.md)
