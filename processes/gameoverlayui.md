---
name: "GameOverlayUI"
summary: "Probably draws Game Overlay, the panel opened over a full-screen game with Command-Esc or the menu bar's Game icon."
summary_basis: inferred
path: "/System/Library/CoreServices/GameOverlayUI.app/Contents/MacOS/GameOverlayUI"
kind: angel
launchd_labels: ["com.apple.GameOverlayUI"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# GameOverlayUI

Probably draws Game Overlay, the panel opened over a full-screen game with Command-Esc or the menu bar's Game icon.

| | |
|---|---|
| Kind | angel |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Game Overlay, Game Mode, Game Center, Apple Games app |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about GameOverlayUI](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GameOverlayUI%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GameOverlayUI%3A%20&process=GameOverlayUI) |

## What it does

This CoreServices app is started by a launchd job as the logged-in user and links Apple's GameCenterOverlayService, GameCenterUI, GameStoreKit and GameController frameworks. Its entitlements also cover contacts, FaceTime calls, payments and App Store services, but no Apple page found names the process.

**History.** Apple lists Game Overlay for macOS Tahoe 26 or later; Sonoma 14 and Sequoia 15 switch Game Mode from the menu bar's Game menu.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.GameOverlayUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/GameOverlayUI.app/Contents/MacOS/GameOverlayUI`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Game Overlay, with its Game Mode switch and Game Center panels, would probably not appear over games. (inferred)

**Supported way to turn it off.** System Settings \> Keyboard \> Keyboard Shortcuts \> Mission Control \> Game Overlay reportedly turns off the Command-Esc shortcut; it is not confirmed that it stops the process.

## What you can do

- If Command-Esc no longer works in another app, turn off System Settings \> Keyboard \> Keyboard Shortcuts \> Mission Control \> Game Overlay. **Risk:** Command-Esc stops opening Game Overlay. ([reported](https://imimot.com/help/mitti/troubleshooting/cmd-esc-for-panic-on-macos-26-tahoe))
- To open Game Overlay, put the game in full screen, then press Command-Esc or click the menu bar's Game icon. **Risk:** None known. ([documented](https://support.apple.com/en-us/105118))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, camera.
- **Entitlements:** 73, among them private user data (6), credentials and keys (1), kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.GameOverlayUI`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.contactsui`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow.overridable`, `com.apple.private.tcc.manager.access.read`, `com.apple.security.personal-information.addressbook`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `DataProtectionClass`, `adi-client`, `application-identifier`, `com.apple.Contacts.database-allow`, `com.apple.FaceTime.NoPrompt`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.bannerkit.post`, `com.apple.coreduetd.context`, `com.apple.coretelephony.Calls.allow`, `com.apple.coretelephony.Identity.get`, `com.apple.developer.default-data-protection`, `com.apple.developer.game-center`, `com.apple.frontboard.launchapplications`, `com.apple.gamepolicyd.app.privileged`, `com.apple.itunesstored.private`, `com.apple.managedconfiguration.profiled-access`, `com.apple.mobile.deleted.AllowFreeSpace`, `com.apple.payment.all-access`, `com.apple.payment.amp-card-enrollment`, `com.apple.private.CallHistory.read`, `com.apple.private.ClipServices`, `com.apple.private.ClipServices.request-install-clips`, `com.apple.private.amsondevicestoraged`, `com.apple.private.applemediaservices`, `com.apple.private.appstorecomponents`, `com.apple.private.appstorecomponents.build-lockup-from-mapi-response`, `com.apple.private.appstored`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.avatar.store`, `com.apple.private.biome.read-only`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.canGetAppLinkInfo`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.darwin-notification.restrict-post.GameOverlayUI.dashboardControlsVisibilityChanged`, `com.apple.private.game-center`, `com.apple.private.imcore.imagent`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.jetpackassetd`, `com.apple.private.messages.associated-message-extension-bundle-identifiers`, `com.apple.private.security.container-required`, `com.apple.private.servicesintelligence`, `com.apple.private.storekit`, `com.apple.runningboard.assertions.angeltarget`, `com.apple.runningboard.jetengine`, `com.apple.runningboard.process-state`, `com.apple.runningboard.trustedtarget`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-lookup.local-name`, `com.apple.security.exception.mach-register.local-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.springboard.hardware-button-service.event-consumption`, `com.apple.springboard.remote-alert`, `com.apple.storekit.client-override`, `com.apple.symptom_analytics.query`, `com.apple.telephonyutilities.callservicesd`, `fairplay-client`

</details>

## Management profile keys

- `allowGameCenter (com.apple.applicationaccess)`: If false, disables Game Center; Apple's text does not mention Game Overlay, so the effect on this process is not confirmed. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.GameOverlayUI` (angel): `/System/Library/LaunchAngels/com.apple.GameOverlayUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CMD+ESC for Panic on macOS 26 Tahoe](https://imimot.com/help/mitti/troubleshooting/cmd-esc-for-panic-on-macos-26-tahoe) (Mitti Help (Imimot), 2026-11-26): How the shortcut can block Command-Esc in other apps, and where to turn it off.
2. [Use Game Mode](https://support.apple.com/en-us/105118) (Apple Support, 2026-09-14): Apple's steps to open Game Overlay and switch Game Mode for one game.
3. [Game Overlay am Mac: Nützliches, aber unzuverlässiges Feature von macOS Tahoe](https://www.sir-apfelot.de/game-overlay-am-mac-nuetzliches-aber-unzuverlaessiges-feature-von-macos-tahoe-68538/) (Sir Apfelot, 2025-12-24): German hands-on test on macOS 26.2 covering each overlay tab and the failures the author saw.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss GameOverlayUI

Seen it use too much CPU, or know what is missing here? [Open an issue about GameOverlayUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GameOverlayUI%3A%20&process=GameOverlayUI) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GameOverlayUI%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gameoverlayui.md)
