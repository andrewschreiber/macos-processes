---
name: "tccd"
summary: "tccd checks whether an app may use protected data or services, such as the camera, microphone, screen or personal files."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/TCC.framework/Support/tccd"
kind: daemon and agent
launchd_labels: ["com.apple.tccd","com.apple.tccd.system"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tccd

tccd checks whether an app may use protected data or services, such as the camera, microphone, screen or personal files.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Privacy & Security in System Settings, App permission prompts, Full Disk Access, Camera, microphone and screen recording access, Accessibility access |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about tccd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tccd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tccd%3A%20&process=tccd) |

## What it does

tccd implements Transparency, Consent and Control (TCC), with one instance running as root for system-wide permissions and another as the logged-in user for per-user permissions. It checks recorded decisions and device management rules for the app responsible for the request, so a command run in Terminal is usually judged by Terminal's permissions.

**History.** Microsoft dates TCC to OS X Mountain Lion in 2012. Its current form came with macOS 10.14 Mojave in 2018. macOS 15.4 added Endpoint Security events for permission changes. Huntress reports that macOS 27.0 moved the per-user database to a protected directory, and that 27.3 split up the Device Control and Data Access category and added consent screens for Full Disk Access.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tccd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/TCC.framework/Support/tccd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.7 MB in 2 copies |
| CPU time, idle desktop | 0.02 s in 30 minutes, 9.7 s in the first hour after startup |
| Wakeups, idle desktop | 3 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 3 to 3.3 MB (4 runs) |
| CPU time, minimal VM image | 1.84 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Requests for the camera, microphone, screen or protected files would probably go unanswered, and permission prompts would probably not appear. (inferred)

## Why it gets busy

- One user on macOS 26.2 saw tccd, fileproviderd and Pages all busy until Pages was quit. The cause is not confirmed. ([reported](https://web.archive.org/web/20261116213513/https://discussions.apple.com/thread/256139451), not rechecked)
- An app or helper repeatedly asks for protected access, and each request needs a check. (inferred)

## What you can do

- If tccd is busy while Pages is open, save your work, quit Pages and see whether tccd settles. **Risk:** Unsaved changes can be lost. The load may return when the document is reopened. ([reported](https://web.archive.org/web/20261116213513/https://discussions.apple.com/thread/256139451), not rechecked)
- Read the log entries of the subsystem com.apple.TCC around the time of the problem to see which app asks and how TCC answers. **Risk:** Changes nothing, but there can be thousands of entries. ([reported](https://eclecticlight.co/2018/10/10/watching-mojaves-privacy-protection-at-work/))
- If one app has a wrong or stuck permission, reset only that app in Terminal: tccutil reset All followed by its bundle ID. **Risk:** The app must ask for its permissions again. ([documented](https://developer.apple.com/tutorials/data/documentation/xcode/resetting-access-to-protected-resources-in-macos.md))
- If one permission is wrong for many apps, reset that service, for example: tccutil reset Calendar. **Risk:** Every app loses its choice for that service, for all user accounts if run with sudo. ([documented](https://developer.apple.com/tutorials/data/documentation/xcode/resetting-access-to-protected-resources-in-macos.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 24, among them private user data (6), protected system storage (4), security controls (2), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.tccd`, `com.apple.usernotifications.delegate.com.apple.tccd`, `com.apple.tccd.system`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.internal.db_path_registry`, `com.apple.private.tcc.managed-tccs`, `com.apple.private.tcc.manager`, `com.apple.private.tcc.system-tccd-forwarder`, `com.apple.tcc.remote-authorization-service`

**Protected system storage:** `com.apple.private.security.storage.SystemTCC`, `com.apple.private.security.storage.TCC`, `com.apple.rootless.storage.TCC`, `com.apple.rootless.storage.remotemanagementd`

**Security controls:** `com.apple.private.endpoint-security.submit.tcc`, `com.apple.private.security.syspolicy.bundle-protection.metrics`

**Kernel and hardware:** `com.apple.private.kernel.global-proc-info`

**Other:** `com.apple.fileprovider.acl-read`, `com.apple.private.accessibility.visuals`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.notificationcenterui.tcc`, `com.apple.private.responsibility.set-arbitrary`, `com.apple.private.security.protected-system-container`, `com.apple.private.system-extensions.tcc`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.runningboard.process-state`

</details>

## Files

- `/Library/Application Support/com.apple.TCC/TCC.db`: System-wide permission database. It holds Full Disk Access decisions, which apply to all users. ([source](https://www.huntress.com/blog/macos-tcc-privacy-controls))
- `/private/var/containers/Data/ProtectedSystem/[GUID]/Data/Library/Application Support/com.apple.TCC/TCC.db`: Per-user database since macOS 27.0, in a SIP-protected directory. ([source](https://www.huntress.com/blog/macos-tcc-privacy-controls))
- `~/Library/Application Support/com.apple.TCC/TCC.db`: Per-user database, as described in 2023. ([source](https://eclecticlight.co/2023/02/09/should-you-reset-its-database-or-delete-it-the-woes-of-tcc/))

## Management profile keys

- `com.apple.TCC.configuration-profile-policy: Services > SystemPolicyAllFiles`: Sets whether a named app can access all protected files, including system administration files. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.TCC.configuration-profile-policy.yaml))
- `com.apple.TCC.configuration-profile-policy: Services > ScreenCapture`: Can deny a named app screen capture, but cannot grant it. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.TCC.configuration-profile-policy.yaml))
- `com.apple.configuration.app.settings: Privacy > PermissionDefaults`: Declarative setting from macOS 27.0 for per-app permission defaults, such as Accessibility, Camera and Microphone. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/app.settings.yaml))

## launchd jobs

- `com.apple.tccd` (agent): `/System/Library/LaunchAgents/com.apple.tccd.plist`
- `com.apple.tccd.system` (daemon): `/System/Library/LaunchDaemons/com.apple.tccd.system.plist`

## Security history

- [CVE-2025-43412](https://support.apple.com/en-us/125634), fixed in macOS Tahoe 26.1: An app may be able to break out of its sandbox. Apple names the component TCC, not this process.
- [CVE-2025-31195](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to break out of its sandbox. Apple names the component TCC, not this process.
- [CVE-2024-54558](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to trick a user into granting access to photos from the user's photo library. Apple names the component TCC, not this process.
- [CVE-2024-44133](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: On MDM managed devices, an app may be able to bypass certain Privacy preferences. Apple names the component TCC, not this process.

- MITRE ATT&CK [T1548.006](https://attack.mitre.org/techniques/T1548/006/) (targeted): When an application requests to access data or a service protected by TCC, the TCC daemon (\`tccd\`) checks the TCC database, located at \`/Library/Application Support/com.apple.TCC/TCC.db\` (and \`~/\` equivalent), and an overwrites file (if connected to an MDM) for existing permissions.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS 27.3 Adds More Granular Controls to Apple's TCC Permissions](https://www.huntress.com/blog/macos-tcc-privacy-controls) (Huntress, 2026-12-17): Explains the permission changes in macOS 27.0 and 27.3 and their meaning for managed Macs.
2. [TCCing is Believing](https://objective-see.org/blog/blog_0x7F.html) (Objective-See, 2025-03-27): Shows how defenders can watch permission changes through Endpoint Security, and where events have gaps.
3. [New macOS vulnerability, "powerdir," could lead to unauthorized user data access](https://www.microsoft.com/en-us/security/blog/2022/01/10/new-macos-vulnerability-powerdir-could-lead-to-unauthorized-user-data-access/) (Microsoft Security Blog, 2022-01-10): Covers the two instances, their databases and a flaw Apple fixed in December 2021.
4. [Watching Mojave's privacy protection at work](https://eclecticlight.co/2018/10/10/watching-mojaves-privacy-protection-at-work/) (The Eclectic Light Company, 2018-10-10): Explains log entries at startup and during access requests, with a filter to find them.
5. [Should you reset its database or delete it? The woes of TCC](https://eclecticlight.co/2023/02/09/should-you-reset-its-database-or-delete-it-the-woes-of-tcc/) (The Eclectic Light Company, 2023-02-09): Compares tccutil resets with deleting the database, and explains why deletion is a last resort.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss tccd

Seen it use too much CPU, or know what is missing here? [Open an issue about tccd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tccd%3A%20&process=tccd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tccd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tccd.md)
