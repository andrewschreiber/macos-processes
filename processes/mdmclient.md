---
name: "mdmclient"
summary: "The Mac's built-in device management client, which receives and carries out profiles and commands from the organization's management (MDM) server."
summary_basis: documented
path: "/usr/libexec/mdmclient"
kind: daemon and agent
launchd_labels: ["com.apple.mdmclient.agent","com.apple.mdmclient.daemon","com.apple.mdmclient.daemon.runatboot"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mdmclient

The Mac's built-in device management client, which receives and carries out profiles and commands from the organization's management (MDM) server.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand, at startup |
| Connected with | Device Management in System Settings, Configuration profiles, Work or school enrollment (MDM), Automated Device Enrollment, Management services such as Jamf Pro, Intune or Addigy |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mdmclient](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdmclient%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdmclient%3A%20&process=mdmclient) |

## What it does

Part of Managed Client (MCX), it runs as a root daemon, started at boot by a separate root job, and as an agent for the logged-in user; both register for Apple push notifications. Apple warns that its command arguments are private and its output can change without notice.

**History.** Addigy reported in March 2024 that macOS 14.4 stopped supporting launchctl kickstart for restarting system services, including the mdmclient daemon, so older advice may fail.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdmclient"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mdmclient`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 18 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Mac cannot receive management profiles or commands. (inferred)
- Administrator commands stay pending. A developer reported this on supervised Macs where the mdmclient daemon was not running, until a reboot. ([reported](https://developer.apple.com/forums/thread/822673))

**Supported way to turn it off.** System Settings \> General \> Device Management: select the enrollment profile and click Remove. This ends management and removes its settings and managed apps. The organization can block removal, so ask the administrator first.

## Why it gets busy

- A Jamf Pro fault (PI115634) repeatedly sent copies of the same profiles. Macs collected hundreds to thousands, and mdmclient, ManagedClient and MCXCompositor used up memory. ([reported](https://community.jamf.com/t5/jamf-pro/macs-running-out-of-memory-since-sonoma-14-1-2/m-p/306615))
- The management server is probably sending commands, asking for device information, or installing profiles. ([inferred](https://support.apple.com/guide/deployment/intro-to-mdm-profiles-depc0aadd3fe/web))

**Normal or not?** A \\"NotNow\\" reply in its log is not always a fault: JumpCloud says a locked, sleeping or inactive Mac can defer commands until it is active. If it persists, check the management console.

## What you can do

- If commands stay pending, unlock the Mac, log in fully, check its network connection, and let the management service retry. **Risk:** Deferred updates or profile changes may then run. ([reported](https://jumpcloud.com/support/troubleshoot-macos-mdm-command-fails-with-notnow-response))
- To see deferred commands, run: log show --info --debug --predicate 'process == "mdmclient" && eventMessage CONTAINS\[cd\] "NotNow"' --style compact **Risk:** Only reads logs; long periods can take a while. ([reported](https://jumpcloud.com/support/troubleshoot-macos-mdm-command-fails-with-notnow-response))
- Admins: search the mdmclient log for "Unable to create MDM identity", which Addigy's watchdog treats as a sign of a possible MDM identity problem. **Risk:** Changes nothing. The page gives no repair for this message. ([reported](https://addigy.com/?p=41521))
- Jamf admins: if one Mac holds hundreds of copies of a profile, remove it from the scope of the affected Security and Privacy profile. Give Jamf Support the reference PI115634. **Risk:** The Mac loses that profile's settings while out of scope. ([reported](https://community.jamf.com/t5/jamf-pro/macs-running-out-of-memory-since-sonoma-14-1-2/m-p/306615))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, calendars, photos, sending keyboard and mouse events, reminders, all files (Full Disk Access), `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 81, among them private user data (2), protected system storage (3), security controls (4), credentials and keys (5), kernel and hardware (2), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.aps.mdmclient.agent.push.development`, `com.apple.aps.mdmclient.agent.push.production`, `com.apple.mdmclient.agent`.
- **Network:** It talks to the organization's management server over HTTPS, at the address set in the enrollment profile. Most services use port 443. Apple devices also reach the Apple Push Notification service on port 5223, with 443 as a fallback.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.modify`

**Protected system storage:** `com.apple.private.security.storage.ConfigurationProfilesPrivate`, `com.apple.rootless.storage.ConfigurationProfilesPrivate`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.amfi.version-restriction`, `com.apple.private.endpoint-security.submit.profile`, `com.apple.private.security.bootpolicy`, `com.apple.private.security.syspolicy.mdm-kext-policy-management`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.iokit.interactive-push`, `com.apple.private.iokit.rdma`

**Network and iCloud:** `com.apple.icloud.findmydeviced.access`, `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.icloud.findmydevice.obliterate`, `com.apple.private.ids.registration`, `com.apple.private.networkextension.configuration-may-skip-prompt`

**Other:** `com.apple.ManagedClient.cloudconfigurationd-access`, `com.apple.accounts.inactive.fullaccess`, `com.apple.appattest.spi`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.bluetooth.system`, `com.apple.cdp.statemachine`, `com.apple.duet.activityscheduler.allow`, `com.apple.managedconfiguration.teslad-access`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.eda`, `com.apple.mobileactivationd.spi`, `com.apple.narrative.client.sep.access`, `com.apple.private.AuthorizationServices`, `com.apple.private.InstallCoordination.AddPersona`, `com.apple.private.InstallCoordination.RemovePersona`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.RecoveryOS.SystemLockoutController`, `com.apple.private.RecoveryOS.SystemLockoutController.DirectRemoval`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.accounts.allaccounts`, `com.apple.private.admin.writeconfig`, `com.apple.private.appstored`, `com.apple.private.bmk.allow`, `com.apple.private.configurationprofiles.bootstraptoken.readwrite`, `com.apple.private.configurationprofiles.readwrite`, `com.apple.private.coreservices.canmanagebackgroundtasks`, `com.apple.private.dark-wake-push`, `com.apple.private.efilogin-helper`, `com.apple.private.enhancedloggingd.client`, `com.apple.private.findmymacd.spi`, `com.apple.private.followup`, `com.apple.private.iaaccounts`, `com.apple.private.logging.admin`, `com.apple.private.logging.preferences`, `com.apple.private.managedclient.mdmclient-private`, `com.apple.private.managedclient.profiledomainservice.host`, `com.apple.private.mis.online_auth_agent`, `com.apple.private.mis.trust.set`, `com.apple.private.notificationcenter-system`, `com.apple.private.opendirectoryd.BootstrapToken`, `com.apple.private.opendirectoryd.securetoken`, `com.apple.private.push-to-wake`, `com.apple.private.security.allow-migration`, `com.apple.private.security.app-install`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.xpc.smd-job-submit`, `com.apple.security.attestation.access`, `com.apple.usermanagerd.persona.background`, `com.apple.usermanagerd.persona.delete`, `com.apple.usermanagerd.persona.fetch`, `com.apple.usermanagerd.persona.setbundle`, `com.apple.wifi.associate`, `com.apple.wifi.scan`, `com.apple.wifi.set_power`

</details>

## Management profile keys

- `com.apple.mdm: ServerURL`: Required. The HTTPS address the device contacts for management instructions. ([source](https://developer.apple.com/documentation/devicemanagement/mdm))
- `com.apple.mdm: CheckInURL`: The HTTPS address for check-in during installation. If not set, the system uses ServerURL. ([source](https://developer.apple.com/documentation/devicemanagement/mdm))
- `com.apple.mdm: CheckOutWhenRemoved`: If true, the device tries to send a Check Out message to the CheckInURL on profile removal. ([source](https://developer.apple.com/documentation/devicemanagement/mdm))

## launchd jobs

- `com.apple.mdmclient.agent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.mdmclient.agent.plist`
- `com.apple.mdmclient.daemon` (daemon): `/System/Library/LaunchDaemons/com.apple.mdmclient.daemon.plist`
- `com.apple.mdmclient.daemon.runatboot` (daemon): `/System/Library/LaunchDaemons/com.apple.mdmclient.daemon.runatboot.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Identifying MDM-managed user accounts on macOS Sequoia](https://derflounder.wordpress.com/2025/04/04/identifying-mdm-managed-user-accounts-on-macos-sequoia/) (Der Flounder, 2025-04-04): Shows how to find which local account receives user-level profiles, with macOS 15.4 example output.
2. [Macs running out of memory since Sonoma 14.1.2](https://community.jamf.com/t5/jamf-pro/macs-running-out-of-memory-since-sonoma-14-1-2/m-p/306615) (Jamf Nation, 2023-12-12): Traces runaway memory use to a Jamf Pro known issue with duplicate profiles and gives a workaround.
3. [macOS 14.4 and the Addigy MDM Watchdog](https://addigy.com/?p=41521) (Addigy, 2024-03-07): Explains why scripts that restart the daemon with launchctl kickstart fail from macOS 14.4.
4. [mdmclient - Configuration Profiles documentation](https://mosen.github.io/profiledocs/troubleshooting/mdmclient.html) (MacAdmins Community, 2016): An old list of troubleshooting subcommands; Apple says the arguments can change.
5. [SecurityAgent taking focus for plugin in macOS 26.1](https://developer.apple.com/forums/thread/807112) (Apple Developer Forums): A developer links periodic mdmclient checks to SecurityAgent taking window focus. Apple has not confirmed the cause there.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss mdmclient

Seen it use too much CPU, or know what is missing here? [Open an issue about mdmclient](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdmclient%3A%20&process=mdmclient) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdmclient%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mdmclient.md)
