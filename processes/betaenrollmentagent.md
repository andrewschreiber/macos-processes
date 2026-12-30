---
name: "betaenrollmentagent"
summary: "Sets and reads whether the Mac is enrolled in Apple's prerelease macOS updates, and in which beta program."
summary_basis: documented
path: "/usr/libexec/betaenrollmentagent"
kind: agent
launchd_labels: ["com.apple.betaenrollmentagent"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# betaenrollmentagent

Sets and reads whether the Mac is enrolled in Apple's prerelease macOS updates, and in which beta program.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Beta Updates in System Settings \> General \> Software Update, Apple Beta Software Program, AppleSeed for IT, Apple Account |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about betaenrollmentagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22betaenrollmentagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=betaenrollmentagent%3A%20&process=betaenrollmentagent) |

## What it does

Apple's man page calls it a background user agent for the private Seeding.framework, with no configuration options and not to be run manually. launchd runs it as the logged-in user, other software reaches it through the Mach service com.apple.seeding.client, and its entitlements cover Apple Account access and software update preferences.

**History.** No source found says when it first appeared; its man page is dated October 21, 2024. Mr. Macintosh reported in May 2023 that from macOS 13.4, seedutil can no longer enroll a Mac in betas, and enrollment needs an Apple Account tied to a beta program.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.betaenrollmentagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/betaenrollmentagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the Mac could not read or change its beta enrollment, so Beta Updates may be missing or fail. (inferred)

**Supported way to turn it off.** System Settings \> General \> Software Update \> Beta Updates: Off. Apple says this appears only if you are enrolled in the Apple Beta Software Program. It stops beta updates, but is not documented to stop this agent.

## Why it gets busy

- Probably when Software Update settings check for available beta programs, or when you change Beta Updates. (inferred)
- Probably when device management offers, requires or removes a beta program. (inferred)

## What it can reach

- **Entitlements:** 15, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.seeding.client`.
- **Network:** Apple lists bpapi.apple.com on port 443 as the host for beta enrollment (support.apple.com/en-us/101555) but does not name the process that connects. This agent is a probable source, as it has the network client entitlement.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.MobileAsset.SoftwareUpdate`, `com.apple.accounts.appleidauthentication.defaultaccess`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.private.accounts.allaccounts`, `com.apple.private.allow-nsurlsession-proxy`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.softwareupdate.preferences`, `com.apple.seeding.daemon.entitlement`

</details>

## Management profile keys

- `com.apple.configuration.softwareupdate.settings: Beta.ProgramEnrollment`: Allowed lets users enroll with their own account. AlwaysOn offers the organization's listed programs without sign-in. AlwaysOff blocks enrollment and removes any existing one. Requires a supervised Mac. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))
- `com.apple.configuration.softwareupdate.settings: Beta.OfferPrograms`: Lists beta programs, each with an organization token, that users may join, including on unsupervised devices. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))
- `com.apple.configuration.softwareupdate.settings: Beta.RequireProgram`: Enrolls the Mac in one beta program automatically when ProgramEnrollment is AlwaysOn. Requires supervision. ([source](https://developer.apple.com/documentation/devicemanagement/enrolling-a-device-in-a-beta-program.md))

## launchd jobs

- `com.apple.betaenrollmentagent` (agent): `/System/Library/LaunchAgents/com.apple.betaenrollmentagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss betaenrollmentagent

Seen it use too much CPU, or know what is missing here? [Open an issue about betaenrollmentagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=betaenrollmentagent%3A%20&process=betaenrollmentagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22betaenrollmentagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/betaenrollmentagent.md)
