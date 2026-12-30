---
name: "secd"
summary: "Controls access to and changes of the logged-in user's keychain items, such as passwords, keys and tokens."
summary_basis: documented
path: "/usr/libexec/secd"
kind: agent
launchd_labels: ["com.apple.secd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# secd

Controls access to and changes of the logged-in user's keychain items, such as passwords, keys and tokens.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/secd)

## Why is secd using so much CPU?

- iCloud Keychain sync that appears stuck. One user's 98% CPU use stopped after changing the Keychain option in iCloud preferences (2018). ([bloovis.github.io](https://bloovis.github.io/bloovis.com/posts/2018-02-15-macos-secd), reported)
- A growing local keychain database. One macOS 10.13 user saw it reach 300 to 500 MB while secd used over 100% of a CPU. ([developer.apple.com](https://developer.apple.com/forums/thread/105722), reported, not rechecked)
- Heavy disk writes with constant CPU use. One user reported gigabytes written within seconds; the cause was not confirmed. ([news.ycombinator.com](https://news.ycombinator.com/item?id=39451494), reported)
- High use at the same time as accountsd, reported on macOS Catalina. The author suspected blocked access to keychain items but did not confirm it. ([waal70blog.wordpress.com](https://waal70blog.wordpress.com/2019/12/16/accountsd-and-secd-high-cpu-usage-on-catalina/comment-page-1/), reported)

## What you can do

- In System Settings, click your name, iCloud, then Passwords (Passwords & Keychain in Sonoma or earlier), and turn on Sync this Mac if it is off. A user fixed high CPU with the older version of this switch. **Risk:** Starts iCloud Keychain sync on this Mac. The user had to enter a password, a security code and an SMS code. ([bloovis.github.io](https://bloovis.github.io/bloovis.com/posts/2018-02-15-macos-secd), reported)
- If passwords do not sync, check that Sync this Mac is on in the same settings. **Risk:** Starts iCloud Keychain sync on this Mac. Apple's page lists no specific risk. ([support.apple.com](https://support.apple.com/en-us/102441), documented)

## Is secd a virus?

The genuine secd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.secd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/secd`.

## Can I disable secd?

- Apps cannot read or change keychain items that go through secd. (documented)
- Probably iCloud Keychain sync and shared password groups, because this launchd job registers the sync services. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> Passwords \> Sync this Mac (Passwords & Keychain in Sonoma or earlier). This turns off iCloud Keychain sync only. secd still serves the local keychain.

## What does secd do?

This per-user launchd agent, which Apple's man page calls the "centralised keychain agent", is separate from securityd. Its Mach services include names for CKKS, Octagon, SOS, escrow updates and keychain sharing, which with its CloudKit and push entitlements points to iCloud Keychain sync work as well as local requests.

**Starts.** On demand.

**Connected with.** iCloud Keychain, Passwords app, Safari password AutoFill, Shared password groups, Apps that store logins in the keychain.

**History.** The data protection keychain and iCloud Keychain came to the Mac in OS X 10.9, according to The Eclectic Light Company, which does not say when secd first appeared. Its man page is dated November 2, 2016.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0.51 s in 30 minutes, 1.54 s in the first hour after startup |
| Wakeups, idle desktop | 103 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 76, among them private user data (1), protected system storage (2), security controls (1), credentials and keys (9), kernel and hardware (1), Network and iCloud (23). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.security.escrow-update`, `com.apple.security.kcsharing`, `com.apple.security.octagon`.
- **Network:** Probably iCloud (CloudKit) to sync keychain items and Apple's push service to learn about changes, inferred from its entitlements, frameworks and the com.apple.securityd.aps service.

<details><summary>All 76 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.Keychains`
- `com.apple.private.security.storage.SFAnalytics`

**Security controls**

- `com.apple.private.amfi.version-restriction`

**Credentials and keys**

- `com.apple.CloudKeychainProxy.client`
- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.enable_cache_flow`
- `com.apple.keystore.keybag.create`
- `com.apple.keystore.keybag.load`
- `com.apple.keystore.lockassertion`
- `com.apple.private.LocalAuthentication.PasscodeStashSecret`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.keychain.kcsharing.invitation.manager`

**Kernel and hardware**

- `com.apple.private.iokit.nvram-write-access`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.allowUnverifiedAccount`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.notifyOnAccountWarmup`
- `com.apple.private.cloudkit.participant-pii`
- `com.apple.private.cloudkit.prefix`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.supportservice`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `allow-obliterate-device`
- `allow-softwareupdated`
- `application-identifier`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authentication-services.credential-sharing-groups`
- `com.apple.authkit.client.private`
- `com.apple.authkit.devicelist.server-only`
- `com.apple.cdp.followup`
- `com.apple.cdp.statemachine`
- `com.apple.cdp.utility`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.mkb.usersession.info`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.associated-domains`
- `com.apple.private.cloudcoreinternal.allow-custom-bundle-ids`
- `com.apple.private.dark-wake-push`
- `com.apple.private.followup`
- `com.apple.private.imcore.imagent`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.imcore.remoteurlconnection`
- `com.apple.private.lockdown.finegrained-get`
- `com.apple.private.necp.match`
- `com.apple.private.rtcreportingd`
- `com.apple.private.securityd.get-derived-entropy`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.private.trustedpeershelper.client`
- `com.apple.securebackupd.access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.script-restrictions`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.symptom_diagnostics.report`
- `com.apple.usermanagerd.persona.fetch`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/Keychains/UUID/keychain-2.db`: SQLite database of the data protection keychain. UUID differs on each Mac. Apple warns that its location and structure can change. Deleting it can remove passwords that exist only on this Mac. ([source](https://developer.apple.com/forums/thread/724023))

## Management profile keys

- `allowCloudKeychainSync (com.apple.applicationaccess)`: If false, disables iCloud Keychain synchronization. Default is true. Available from macOS 10.12. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.secd` (agent), session: Background, CryptexContainer: `/System/Library/LaunchAgents/com.apple.secd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [accountsd and secd high CPU usage on Catalina](https://waal70blog.wordpress.com/2019/12/16/accountsd-and-secd-high-cpu-usage-on-catalina/comment-page-1/) (waal70blog, 2019-12-16): Many commenters report results. The fix deletes the local keychain folder and can lose saved passwords, so back up first.
2. [iCloud Keychain database grows when 2-factor enabled](https://developer.apple.com/forums/thread/105722) (Apple Developer Forums, 2018-07): Log lines and database sizes from a case where secd used a full CPU. No replies.
3. [Comment on secd CPU and disk use](https://news.ycombinator.com/item?id=39451494) (Hacker News, 2024-02-21): Reports heavy disk writes and warns that deleting the keychain folder also wipes local items such as Touch ID configuration.
4. [Mac OS Sierra and secd hogging CPU](https://bloovis.github.io/bloovis.com/posts/2018-02-15-macos-secd) (bloovis.com, 2018-02-15): High CPU that ended after changing the iCloud Keychain option.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about secd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=secd%3A%20&process=secd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22secd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
