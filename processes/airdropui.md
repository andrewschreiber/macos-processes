---
name: "AirDropUI"
summary: "Probably draws the AirDrop screens, such as transfer prompts, progress and notifications."
summary_basis: inferred
path: "/System/Library/CoreServices/AirDropUI.app/Contents/MacOS/AirDropUI"
kind: angel
launchd_labels: ["com.apple.sharing.airdropui"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AirDropUI

Probably draws the AirDrop screens, such as transfer prompts, progress and notifications.

| | |
|---|---|
| Kind | angel |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | AirDrop |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AirDropUI](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirDropUI%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirDropUI%3A%20&process=AirDropUI) |

## What it does

This Apple app bundle in CoreServices is started by launchd as an angel job running as the logged-in user, with entitlements including AirDrop client and settings access, Live Activity requests, Contacts and Photos storage. One of its Mach services is a notification delegate for AirDropUIRemoteNotifications, but no Apple page or other source describing this process was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Sharing.AirDropUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/AirDropUI.app/Contents/MacOS/AirDropUI`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- AirDrop prompts, progress display and notifications would probably not appear. (inferred)

**Supported way to turn it off.** Control Center in the menu bar \> AirDrop: click the AirDrop icon to turn the feature off. Whether this also stops the process is not known.

## What it can reach

- **Entitlements:** 57, among them private user data (3), protected system storage (2), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.sharing.airdropui.services`, `com.apple.usernotifications.delegate.com.apple.Sharing.AirDropUIRemoteNotifications`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.contactsui`, `com.apple.private.tcc.allow.overridable`

**Protected system storage:** `com.apple.private.security.storage.MessagesMetaData`, `com.apple.private.security.storage.Photos`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.CommCenter.fine-grained`, `com.apple.ProximityControl.ProximityHandoffInteractions`, `com.apple.QuartzCore.global-capture`, `com.apple.QuartzCore.secure-mode`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.posterboardservices.data-store`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.accounts.allaccounts`, `com.apple.private.activitykit.canBypassActivityCountLimits`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.airdrop.client`, `com.apple.private.airdrop.settings`, `com.apple.private.biome.writer`, `com.apple.private.coreservices.cangetcurrentactivityinfo`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.imcore.imagent`, `com.apple.private.menubar.hide-live-activity-settings`, `com.apple.private.messages.collaboration-initiate-send`, `com.apple.private.screentime-communication`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sensitivecontentanalysis.client`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.prominentPresentationAssertionRequester`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.private.shared-with-you.on-screen-content`, `com.apple.private.sociallayer.highlights`, `com.apple.private.sociallayer.shareable-content`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.runningboard.assertions.angeltarget`, `com.apple.runningboard.posterkit.host`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.springboard-services`, `com.apple.sharing.Client`, `com.apple.sharing.airdrop.service`, `com.apple.sharing.applaunch.service`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.remote-alert`, `com.apple.springboard.topButtonFrames`, `com.apple.telephonyutilities.callservicesd`

</details>

## Management profile keys

- `allowAirDrop`: If false, disables AirDrop (macOS 10.13 and later). Apple does not say what happens to this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.sharing.airdropui` (angel): `/System/Library/LaunchAngels/com.apple.sharing.airdropui.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AirDropUI

Seen it use too much CPU, or know what is missing here? [Open an issue about AirDropUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirDropUI%3A%20&process=AirDropUI) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirDropUI%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/airdropui.md)
