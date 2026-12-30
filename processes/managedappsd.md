---
name: "managedappsd"
summary: "Gives managed apps the configuration and secrets an administrator provisioned, such as passwords, certificates and identities."
summary_basis: documented
path: "/usr/libexec/managedappsd"
kind: daemon and agent
launchd_labels: ["com.apple.devicemanagementclient.ManagedAppsAgent","com.apple.devicemanagementclient.managedappsd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# managedappsd

Gives managed apps the configuration and secrets an administrator provisioned, such as passwords, certificates and identities.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Apps managed by a work or school, Device management (MDM), Declarative app management, ManagedApp framework |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about managedappsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedappsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedappsd%3A%20&process=managedappsd) |

## What it does

It runs as a root daemon and as an agent for the logged-in user. Its link to Apple's ManagedApp framework is inferred from its man page wording and its own frameworks, because the Apple web pages checked do not name managedappsd.

**History.** Apple opened the ManagedApp framework to Mac apps with macOS 27, after iOS 18.4, iPadOS 18.4 and visionOS 2.4. The man page is dated December 3, 2025; no source found says which macOS version first included the process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.devicemanagementclient.managedappsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/managedappsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Managed apps would probably not receive administrator-provisioned settings they ask for. (inferred)
- Managed apps that rely on provisioned passwords, certificates or identities would probably fail to sign in or authenticate. (inferred)

## What you can do

- Watch its log while you open the affected app: log stream --predicate 'senderImagePath contains "managedappsd"' **Risk:** Changes nothing, but review the log for managed app details before sharing it. (documented)
- If a managed app ignores its settings, check the device's log for a configuration decoding error, and compare the management server's property list with the app developer's specification. **Risk:** Reading the log changes nothing. A corrected configuration affects every device that receives it, so test on one Mac first. ([documented](https://developer.apple.com/documentation/managedapp/managedappconfigurationprovider.md))

## What it can reach

- **Entitlements:** 11, among them credentials and keys (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.devicemanagementclient.managedappsd.agent`, `com.apple.devicemanagementclient.managedappsd`.
- **Network:** It is entitled to make outgoing connections, but no source found says to which servers.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.device-configuration.effective-configuration-ids.read`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.private.device-configuration.provider.allowed-provider-ids`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.managedclient.configurationprofiles.installsource`, `com.apple.private.managedclient.managedapps.install`, `com.apple.private.remotemanagement.subscriber`, `com.apple.private.security.protected-system-container`

</details>

## Management profile keys

- `com.apple.configuration.app.managed: AppConfig`: Supplies configuration data and credentials, such as certificates, to a managed app through a declarative configuration, not a classic profile payload. ([source](https://developer.apple.com/documentation/devicemanagement/appmanaged.md))
- `com.apple.configuration.app.managed: ExtensionConfigs`: Supplies separate configuration data and credentials to a managed app's extensions. ([source](https://developer.apple.com/documentation/devicemanagement/appmanaged.md))

## launchd jobs

- `com.apple.devicemanagementclient.ManagedAppsAgent` (agent): `/System/Library/LaunchAgents/com.apple.devicemanagementclient.ManagedAppsAgent.plist`
- `com.apple.devicemanagementclient.managedappsd` (daemon): `/System/Library/LaunchDaemons/com.apple.devicemanagementclient.managedappsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss managedappsd

Seen it use too much CPU, or know what is missing here? [Open an issue about managedappsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=managedappsd%3A%20&process=managedappsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22managedappsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedappsd.md)
