---
name: "managedeventsd"
summary: "Allows or blocks disk mounts and program launches according to an organization's device management policies."
summary_basis: documented
path: "/usr/libexec/managedeventsd"
kind: daemon
launchd_labels: ["com.apple.devicemanagementclient.managedeventsd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# managedeventsd

Allows or blocks disk mounts and program launches according to an organization's device management policies.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Device management (MDM), Allowed and denied apps and binaries (macOS 27), External and network storage restrictions |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about managedeventsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedeventsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedeventsd%3A%20&process=managedeventsd) |

## What it does

This root daemon is kept alive by launchd and uses Apple's Endpoint Security API. In one admin's macOS 27 tests, a separate process, LaunchPolicyAlertAgent, showed the user the alert.

**History.** Its man page is dated January 11, 2024. A security researcher reported that it appeared substantially rewritten in a macOS 27.0 beta, with launch restriction enforcement.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.devicemanagementclient.managedeventsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/managedeventsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Rules on which programs may run would probably not be enforced. (inferred)
- Managed disk mount limits would probably not be enforced. (inferred)

## Why it gets busy

- A new or changed launch policy makes it clear its cache and check all running processes. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))
- Many programs start quickly under a launch policy, such as during software builds, and each probably needs a decision. (inferred)

**Normal or not?** With a launch policy, log lines such as \\"Policy changed\\", \\"Beginning process sweep\\" and \\"DENIED exec\\" are expected. One admin found that \\"Policy changed\\" alone does not prove that new rules arrived.

## What you can do

- If an app will not open or quits by itself, search the log for subsystem com.apple.devicemanagementclient.managedeventsd, category LaunchPolicy. "DENIED exec" lines give the blocked program's full path. **Risk:** None, only reads the log. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))
- Admins: correct the program's rule in the app settings configuration, then sync the Mac. **Risk:** Rules apply at once, with no report-only mode. An incomplete allow list quits working apps, and one malformed rule can make the Mac reject the whole profile. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))
- Admins: to roll back, unassign the configuration in the management service and sync the Mac. **Risk:** Ends that configuration's app restrictions. ([reported](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceEndpointSecurityClient`, all files (Full Disk Access).
- **Entitlements:** 7, among them private user data (1), protected system storage (1), security controls (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.devicemanagementclient.managedeventsd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.ManagedConfigurationFiles`

**Security controls:** `com.apple.developer.endpoint-security.client`, `com.apple.private.endpoint-security.client`, `com.apple.private.endpoint-security.xpc.control`

**Other:** `com.apple.private.devicemanagementclient.alert-agent-client`, `com.apple.private.signal`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.devicemanagementclient.managedeventsd.plist`: The launchd job, per the man page.
- `/private/var/db/ManagedConfigurationFiles/LaunchRestriction/`: Reported to hold launch\_restrictions.plist, the launch policy it reads, in one researcher's post about a macOS 27.0 beta. ([source](https://x.com/rad9800/status/2083538542224191828?lang=en))

## Management profile keys

- `com.apple.configuration.app.settings: Allowed.DeniedBinaries`: Blocks or quits the listed programs on supervised Macs with macOS 27. Apple says an Endpoint Security client enforces it but does not name this daemon. ([source](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries.md))
- `com.apple.configuration.app.settings: Allowed.AllowedBinaries`: Blocks or quits all but the listed programs and essential system programs. AlwaysAllowManagedApps can add managed apps to the list. ([source](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries.md))
- `com.apple.configuration.diskmanagement.settings: Restrictions (ExternalStorage, NetworkStorage)`: Restricts external and network storage on supervised Macs, macOS 15 or later. The link to this daemon is inferred from its man page, which covers mount restrictions. ([source](https://developer.apple.com/documentation/devicemanagement/diskmanagementsettings.md))

## launchd jobs

- `com.apple.devicemanagementclient.managedeventsd` (daemon): `/System/Library/LaunchDaemons/com.apple.devicemanagementclient.managedeventsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WDAC for macOS? App Control on macOS 27 with Intune](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/) (Intune - In Real Life, 2026-10-01): Allow and deny rule tests on a test Mac, with this daemon's log lines and mistakes to avoid.
2. [Allowing and denying apps and binaries](https://developer.apple.com/documentation/devicemanagement/allowing-and-denying-apps-and-binaries) (Apple Developer Documentation, 2026): How to write matching rules, with example configurations and codesign commands.
3. [Allow and deny apps and binaries on Apple devices](https://support.apple.com/en-mt/guide/deployment/dep001044b08/web) (Apple Support): Apple's account of the decision process, built-in core policy and always-allowed paths.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss managedeventsd

Seen it use too much CPU, or know what is missing here? [Open an issue about managedeventsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedeventsd%3A%20&process=managedeventsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedeventsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedeventsd.md)
