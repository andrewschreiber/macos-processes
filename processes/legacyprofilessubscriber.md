---
name: "LegacyProfilesSubscriber"
summary: "Applies configuration profiles that a device management service delivers through declarative device management."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/LegacyProfilesSubscriber.xpc/Contents/MacOS/LegacyProfilesSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# LegacyProfilesSubscriber

Applies configuration profiles that a device management service delivers through declarative device management.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Declarative device management, Configuration profiles, MDM enrollment |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about LegacyProfilesSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LegacyProfilesSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LegacyProfilesSubscriber%3A%20&process=LegacyProfilesSubscriber) |

## What it does

It is an XPC service inside Apple's private RemoteManagement framework. Published logs from macOS Sequoia show it processing declarations of the type com.apple.configuration.legacy, in both device scope and user scope. Apple documents that type as a declaration that makes the device download and install a traditional MDM profile. Its entitlements for configuration profiles fit that job.

**History.** Apple lists the legacy profile declaration as available from macOS 13.0. No source found says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.LegacyProfilesSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/LegacyProfilesSubscriber.xpc/Contents/MacOS/LegacyProfilesSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.6 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Profiles sent as legacy declarations would probably not be installed or updated. (inferred)

## Why it gets busy

**Normal or not?** In published macOS Sequoia logs, it starts, fetches legacy configurations, and finishes in under a second, even when the list is empty.

## What you can do

- If a declared legacy profile is marked invalid and does not take over the MDM-installed one, have the MDM administrator match PayloadIdentifier, PayloadUUID, and payload order. **Risk:** While the declaration is active, MDM commands can no longer install, update, or remove that profile. ([documented](https://developer.apple.com/documentation/devicemanagement/legacyprofile.md))
- If a profile installed by MDM command must change, send the update by MDM command, not by declaration. One MDM project fixed the refused update this way. **Risk:** The profile does not move to declarative management. ([reported](https://github.com/m7kni/brewmdm-control-plane/issues/282))
- If a declared legacy profile does not update on macOS 14.0, update to macOS 14.1 or later, which should resolve it according to SimpleMDM. **Risk:** On 14.0, the updated profile must be removed and reinstalled, and its settings may not apply in between. ([reported](https://simplemdm.pdq.com/hc/en-us/articles/19355848135707-Declarative-Device-Management-DDM))

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.managedclient.configurationprofiles.installsource`, `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.legacy (ProfileURL)`: A declaration, not a profile key, that makes the device download a profile from an MDM server URL and install it. ([source](https://developer.apple.com/documentation/devicemanagement/legacyprofile.md))
- `com.apple.configuration.legacy (ProfileAssetReference)`: A declaration, not a profile key. It makes the device download the profile using an asset and install it. ([source](https://developer.apple.com/documentation/devicemanagement/legacyprofile.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [PPPC layer installed by MDM command cannot be updated through declarative management](https://github.com/m7kni/brewmdm-control-plane/issues/282) (GitHub, 2026-12-27): Shows the exact refusal message, error code 1205, the cause, and the server-side fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss LegacyProfilesSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about LegacyProfilesSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=LegacyProfilesSubscriber%3A%20&process=LegacyProfilesSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22LegacyProfilesSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/legacyprofilessubscriber.md)
