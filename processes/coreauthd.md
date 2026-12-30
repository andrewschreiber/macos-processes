---
name: "coreauthd"
summary: "Runs Apple's LocalAuthentication service, which tracks authentication sessions and shows Touch ID and password prompts."
summary_basis: documented
path: "/System/Library/Frameworks/LocalAuthentication.framework/Support/coreauthd"
kind: daemon and agent
launchd_labels: ["com.apple.CoreAuthentication.agent","com.apple.CoreAuthentication.daemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coreauthd

Runs Apple's LocalAuthentication service, which tracks authentication sessions and shows Touch ID and password prompts.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Touch ID prompts, Password prompts in apps, Approval with Apple Watch, Touch ID or Apple Watch for sudo |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about coreauthd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreauthd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreauthd%3A%20&process=coreauthd) |

## What it does

Apple says apps using the LocalAuthentication framework receive only a success or failure result. It also says the Secure Enclave manages the fingerprint data, out of reach of apps and the operating system.

**History.** Its man page is dated January 17, 2017, and How-To Geek described it in December 2017. No source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coreauthd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/LocalAuthentication.framework/Support/coreauthd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.3 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2.5 to 2.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Touch ID and password prompts requested through LocalAuthentication would probably fail or not appear. (inferred)
- Approving app requests with Apple Watch would probably fail, because logs show coreauthd choosing between Touch ID and Watch. ([inferred](https://github.com/mostpinkest/pam-watchid/issues/9))

**Supported way to turn it off.** System Settings \> Touch ID & Password turns individual uses of Touch ID and Apple Watch on or off, but not coreauthd itself.

## Why it gets busy

- An app or system feature asks the user to authenticate. (documented)

**Normal or not?** How-To Geek says you should not see it use a lot of CPU or memory. Two copies, one as root and one as the logged-in user, match its two launchd jobs.

## What it can reach

- **Entitlements:** 40, among them protected system storage (1), credentials and keys (15), kernel and hardware (2), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 11, for example `com.apple.CoreAuthentication.agent`, `com.apple.CoreAuthentication.agent.libxpc`, `com.apple.LocalAuthentication.ap2`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.ExtensibleSSO`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.device`, `com.apple.keystore.device.verify`, `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.EndpointProvider`, `com.apple.private.LocalAuthentication.StatusDump`, `com.apple.private.LocalAuthentication.UI`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.applecredentialmanager.nonautodisposablecontext.allow`, `com.apple.private.applecredentialmanager.oti.config.allow`, `com.apple.private.applecredentialmanager.securestore.PSSO.allow`, `com.apple.private.applecredentialmanager.securestore.allow`, `com.apple.private.applecredentialmanager.securestore.macbuddy.allow`, `com.apple.private.applecredentialmanager.securestore.upp.config.allow`, `com.apple.private.applekeystored`

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.network.intcoproc.restricted`

**Other:** `com.apple.MobileAsset.KextDenyList`, `com.apple.ahp`, `com.apple.apfs.wvek`, `com.apple.authorization.air`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.CoreKDL.allow`, `com.apple.private.DFRSystemModalPresentation`, `com.apple.private.SkyLight.event.monitor`, `com.apple.private.appletamanager.allow`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biometrickit.allow-match`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.lasecureio.remote`, `com.apple.private.platformsso.agent`, `com.apple.private.sharing.unlock-manager`, `com.apple.private.touchbarserver.LASecureIO`, `com.apple.private.trac.bridge.allow`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.sharing.DeviceDiscovery`

</details>

## Management profile keys

- `allowFingerprintForUnlock`: In com.apple.applicationaccess, false stops Touch ID from unlocking the Mac (macOS 10.12.4 or later). ([source](https://developer.apple.com/documentation/devicemanagement/restrictions))

## launchd jobs

- `com.apple.CoreAuthentication.agent` (agent), session: Aqua, LoginWindow, Background, CryptexContainer: `/System/Library/LaunchAgents/com.apple.CoreAuthentication.agent.plist`
- `com.apple.CoreAuthentication.daemon` (daemon): `/System/Library/LaunchDaemons/com.apple.CoreAuthentication.daemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Touch ID missing from the sudo prompt, only the Apple Watch is offered](https://github.com/mostpinkest/pam-watchid/issues/9) (GitHub, 2026-10-31): macOS 27.0.1 logs show how a request made as root can lose the Touch ID option.
2. [first call evaluatePolicy fails after logon](https://developer.apple.com/forums/thread/131437) (Apple Developer Forums, 2020): Logs of a prompt timing out after logout and login on macOS 10.15.4; Apple's engineer asked for a bug report.
3. [AUE\_AUTH\_USER](https://docs.jamf.com/de/compliance-reporter/documentation/AUE_AUTH_USER.html) (Jamf Compliance Reporter documentation): Sample audit record for defenders: a successful Touch ID authentication logged under coreauthd on macOS 10.15.

## Not known yet

- Result of removing it
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss coreauthd

Seen it use too much CPU, or know what is missing here? [Open an issue about coreauthd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreauthd%3A%20&process=coreauthd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreauthd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coreauthd.md)
