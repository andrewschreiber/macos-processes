---
name: "mbsystemadministration"
summary: "Configures system-level settings for Setup Assistant, the app that guides you through setting up a Mac."
summary_basis: documented
path: "/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbsystemadministration"
kind: daemon
launchd_labels: ["com.apple.mbsystemadministration"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mbsystemadministration

Configures system-level settings for Setup Assistant, the app that guides you through setting up a Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Setup Assistant, Migration Assistant |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mbsystemadministration](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbsystemadministration%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbsystemadministration%3A%20&process=mbsystemadministration) |

## What it does

This launchd daemon sits inside the Setup Assistant app bundle, and Apple's man page says it is not meant to be invoked directly. Microsoft researchers reported in 2023 that it refuses callers lacking a required entitlement and runs as the hidden user \_mbsetupuser, while the macOS 27.3 launchd job runs as root.

**History.** A blog post shows its log messages in OS X 10.11.1, and its man page is dated November 10, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbsystemadministration"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbsystemadministration`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Setup Assistant probably could not apply system-level settings. ([inferred](https://www.unix.com/man_page/mojave/8/mbsystemadministration/))
- Migration Assistant probably could not hand its transfer to Setup Assistant. ([inferred](https://www.microsoft.com/en-us/security/blog/2023/05/30/new-macos-vulnerability-migraine-could-bypass-system-integrity-protection))

## Why it gets busy

- Setting up a Mac with Setup Assistant, when system-level settings are applied, per its man page. ([inferred](https://www.unix.com/man_page/mojave/8/mbsystemadministration/))
- Starting a Migration Assistant transfer, which sends requests to Setup Assistant through this process. ([reported](https://www.microsoft.com/en-us/security/blog/2023/05/30/new-macos-vulnerability-migraine-could-bypass-system-integrity-protection))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access), `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 35, among them private user data (1), protected system storage (2), credentials and keys (4), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mbsystemadministration`, `com.apple.mbsystemadministration.override`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`, `com.apple.rootless.install`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.keystore.stash.access`, `com.apple.private.LocalAuthentication.SaveExtractableCredential`, `keychain-access-groups`

**Network and iCloud:** `com.apple.icloud.findmydeviced.access`, `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.ManagedClient.cloudconfigurationd-access`, `com.apple.MobileAsset.SoftwareUpdate`, `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.bluetooth.system`, `com.apple.managedconfiguration.teslad-access`, `com.apple.private.AuthorizationServices`, `com.apple.private.SetupAssistant.FacelessConfiguration`, `com.apple.private.adid`, `com.apple.private.admin.writeconfig`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.configurationprofiles.bootstraptoken.readwrite`, `com.apple.private.iaaccounts`, `com.apple.private.logind.spi`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.mbbackgrounduseragent`, `com.apple.private.mbusertrampoline`, `com.apple.private.opendirectoryd.auth-hint`, `com.apple.private.securityd.stash`, `com.apple.private.sessionagent.spi`, `com.apple.private.storagekitd.destructive`, `com.apple.private.xpc.launchd.per-user-create.mbsetupuser`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.sharing.Client`, `com.apple.sharing.Session`

</details>

## launchd jobs

- `com.apple.mbsystemadministration` (daemon): `/System/Library/LaunchDaemons/com.apple.mbsystemadministration.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Setup Assistant fails on first boot after a fresh install from the m27 installer Recovery (macpro71)](https://github.com/minhnhan-tran/macOS27-HacktinMac/issues/20) (GitHub, 2026-12-06): Setup hang on an unofficial macOS 27 build. A stuck NTFS mount blocked this process; a language setting needed a separate fix.
2. [New macOS vulnerability, Migraine, could bypass System Integrity Protection](https://www.microsoft.com/en-us/security/blog/2023/05/30/new-macos-vulnerability-migraine-could-bypass-system-integrity-protection) (Microsoft Security Blog, 2023-05-30): Explains how this process links Migration Assistant and Setup Assistant, in research on a since-fixed flaw.
3. [OS X v10.11.1 - Frozen Login and/or Blank Screen After Login](https://glvnst.tumblr.com/post/131705224306/os-x-v10111-frozen-login-andor-blank-screen) (galvanist, 2015): Old login freeze with this process's log lines. The author's unverified workaround disables a system daemon.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mbsystemadministration

Seen it use too much CPU, or know what is missing here? [Open an issue about mbsystemadministration](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbsystemadministration%3A%20&process=mbsystemadministration) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbsystemadministration%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mbsystemadministration.md)
