---
name: "SecurityAgent"
summary: "Shows the macOS dialogs that ask for a user name and password for authorization, and handles what the user enters."
summary_basis: documented
path: "/System/Library/Frameworks/Security.framework/Versions/A/MachServices/SecurityAgent.bundle/Contents/MacOS/SecurityAgent"
kind: daemon and agent
launchd_labels: ["com.apple.security.agent","com.apple.security.agent.login"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SecurityAgent

Shows the macOS dialogs that ask for a user name and password for authorization, and handles what the user enters.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, \_securityagent |
| Starts | On demand |
| Connected with | Administrator password dialogs, Authorization Services, Third-party authorization plug-ins |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SecurityAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SecurityAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SecurityAgent%3A%20&process=SecurityAgent) |

## What it does

SecurityAgent is the user interface part of Authorization Services. It runs apart from the requesting app, so the app can get authorization without seeing the user's credentials. On macOS 27.3 it has two launchd jobs: an agent for the logged-in user and a login daemon that runs as \_securityagent. It can also host third-party authorization plug-ins, while plug-ins that run as root are hosted by authorizationhost.

**History.** In a 2008 Apple technical note, it was an app at /System/Library/CoreServices/SecurityAgent.app. In macOS 27.3 it is a bundle inside Security.framework.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SecurityAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/Versions/A/MachServices/SecurityAgent.bundle/Contents/MacOS/SecurityAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 64 to 66 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

- Authorization dialogs would not appear, so apps could not get privileges that need user authentication. ([inferred](https://developer.apple.com/library/archive/documentation/Security/Conceptual/Security_Overview/Architecture/Architecture.html))
- Third-party authorization plug-ins it hosts would probably not work. ([inferred](https://developer.apple.com/library/mac/technotes/tn2108/_index.html))

## Why it gets busy

- An app or system task requests a right that needs user authentication. ([documented](https://developer.apple.com/library/archive/documentation/Security/Conceptual/Security_Overview/Architecture/Architecture.html))
- On managed Macs with a custom authorization plug-in, mdmclient requests com.apple.ServiceManagement.daemons.modify and starts the plug-in chain. ([reported](https://developer.apple.com/forums/thread/807112))
- On a managed Mac with an authorization plug-in, a root LaunchDaemon requests system.privilege.admin. SecurityAgent can start with no dialog. ([reported](https://developer.apple.com/forums/thread/807112))

**Normal or not?** Showing a password dialog when an app requests more privileges is its documented job. Developers report that on macOS 26 it takes keyboard focus while no window is visible.

## What you can do

- If it takes focus with no window, a third-party plug-in in /Library/Security/SecurityAgentPlugins may be the cause. Ask its vendor for a fixed version. **Risk:** Do not just delete the plug-in: authorization rules may still refer to it, and login or admin prompts could fail. ([inferred](https://developer.apple.com/forums/thread/807112))
- For admins who maintain a custom rule: one developer advises keeping is-root first in the rule list when needed, expecting this to help system processes. **Risk:** Can change who is authorized without a prompt; a wrong edit to the authorization database can weaken security or block authentication. Save the original rule and test first. ([reported](https://developer.apple.com/forums/thread/807112))
- Retest the focus problem on macOS 26.6 or later. An Apple engineer said a bug report suggests improvements in the 26.6 beta. **Risk:** The thread does not confirm a fix. macOS updates can break authorization plug-ins, so test yours before a wide rollout. ([reported](https://developer.apple.com/forums/thread/807112?page=2), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 29, among them private user data (1), protected system storage (2), security controls (1), credentials and keys (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.agent`, `com.apple.security.agent.login`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`, `com.apple.rootless.storage.ExtensibleSSO`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Credentials and keys:** `com.apple.keystore.console`, `com.apple.private.LocalAuthentication.SaveExtractableCredential`, `com.apple.private.applecredentialmanager.allow`

**Other:** `com.apple.ahp`, `com.apple.authkit.client.private`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.allow-weak-reply-port`, `com.apple.private.aqua.createSession`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.logind.spi`, `com.apple.private.opendirectoryd.BootstrapToken`, `com.apple.private.opendirectoryd.auth-hint`, `com.apple.private.opendirectoryd.identity`, `com.apple.private.platformsso.agent`, `com.apple.private.security.clear-library-validation`, `com.apple.private.sessionagent.spi`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.smartcard`, `com.apple.systemstatus.domains`, `com.apple.wifi.associate`, `com.apple.wifi.priority.id`, `com.apple.wifi.priority.internal`, `com.apple.wifi.scan`

</details>

## Files

- `/Library/Security/SecurityAgentPlugins/`: Holds third-party authorization plug-ins; review changes here, because plug-ins can take part in login. ([source](https://developer.apple.com/library/mac/technotes/tn2108/_index.html))

## launchd jobs

- `com.apple.security.agent` (agent): `/System/Library/LaunchAgents/com.apple.security.agent.plist`
- `com.apple.security.agent.login` (daemon): `/System/Library/LaunchDaemons/com.apple.security.agent.login.plist`

## Security history

- [CVE-2026-112493](https://support.apple.com/en-us/149521), fixed in macOS Golden Gate 27.2: An app may be able to gain root privileges.
- [CVE-2025-43193](https://support.apple.com/en-us/124149), fixed in macOS Sequoia 15.6: An app may be able to cause a denial-of-service.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SecurityAgent taking focus for plugin in macOS 26.1](https://developer.apple.com/forums/thread/807112) (Apple Developer Forums, 2025-11): Traces the focus problem through logs, with bug numbers, workarounds and Apple engineer replies.
2. [SFAuthorizationPluginView password field does not accept keyboard input until click on macOS Tahoe 26.4.1](https://developer.apple.com/forums/thread/824458) (Apple Developer Forums, 2026-04): Covers a related keyboard focus regression in 26.4, with a bug number and Apple's developer workaround.
3. [Technical Note TN2108](https://developer.apple.com/library/mac/technotes/tn2108/_index.html) (Apple Developer Documentation Archive, 2008-09-08): Old but official note on debugging plug-ins and which process and user host them.
4. [Security Server and Security Agent](https://developer.apple.com/library/archive/documentation/Security/Conceptual/Security_Overview/Architecture/Architecture.html) (Apple Developer Documentation Archive): Apple's explanation of why the dialog runs in its own process.
5. [Authorization Plugin Modification](https://www.elastic.co/guide/en/security/current/authorization-plugin-modification.html) (Elastic): Detection rule that watches the plug-in folder, with known legitimate exceptions.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss SecurityAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about SecurityAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SecurityAgent%3A%20&process=SecurityAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SecurityAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/securityagent.md)
