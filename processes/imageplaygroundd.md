---
name: "imageplaygroundd"
summary: "Generates images in the background and gathers assets for Image Playground, Apple's image creation feature."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/SuggestedImage.framework/Support/imageplaygroundd"
kind: agent
launchd_labels: ["com.apple.imageplaygroundd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# imageplaygroundd

Generates images in the background and gathers assets for Image Playground, Apple's image creation feature.

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | Image Playground, Apple Intelligence |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about imageplaygroundd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22imageplaygroundd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=imageplaygroundd%3A%20&process=imageplaygroundd) |

## What it does

Its man page says it serves the whole Image Playground application stack and is not meant to be run directly. This launchd agent in the private SuggestedImage framework has Mach services for on-demand image requests and app notifications, and entitlements including Apple's model manager, model catalog and media analysis service.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.imageplaygroundd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SuggestedImage.framework/Support/imageplaygroundd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably background and on-demand image generation for Image Playground. (inferred)
- Probably its notifications for the Image Playground app. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> Content & Privacy Restrictions \> Siri \> Image Creation \> Blocked (macOS 27; the options can vary by Siri version and region)

## Why it gets busy

- Background image generation. (documented)
- Gathering assets, which the man page does not specify. (documented)

## What you can do

- If you do not use image creation, block it in Screen Time: Content & Privacy Restrictions \> Siri \> Image Creation \> Blocked. No source confirms that this stops the process. **Risk:** Blocks Siri's Image Creation; may also affect Image Playground, but the page does not say so. ([inferred](https://support.apple.com/guide/mac-help/change-siri-restrictions-settings-screen-z25xrnykpuln/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, photos.
- **Entitlements:** 38, among them private user data (1), protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.imageplaygroundd.onDemandImageRequesterService`, `com.apple.usernotifications.delegate.com.apple.GenerativePlaygroundApp`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `UNUserNotificationCenter`, `application-identifier`, `com.apple.assistant.cdm.client`, `com.apple.duet.activityscheduler.allow`, `com.apple.generativeexperiences.availabilityService`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.View`, `com.apple.mediaanalysisd.client`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.assertion`, `com.apple.modelmanager.forceAssetVersionSwitch`, `com.apple.modelmanager.inference`, `com.apple.posterboardservices.data-store`, `com.apple.posterboardservices.data-store.refreshConfigurations`, `com.apple.private.assetsd.xpcstore_restricted.access`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.ciphermld.allow`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.mediaanalysisd.datamanagement.vuindex`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.springboard.fetchDisplayConfigs`, `com.apple.springboard.wallpaper.display-configuration`

</details>

## Management profile keys

- `AllowImagePlayground (com.apple.configuration.intelligence.settings)`: If false, disables Image Playground. Declarative configuration for supervised Macs with macOS 26.4 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/intelligence.settings.yaml))
- `allowImagePlayground (com.apple.applicationaccess)`: If false, prohibits image generation. Introduced in macOS 15.0, deprecated in 26.4 in favor of the declarative configuration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.imageplaygroundd` (agent): `/System/Library/LaunchAgents/com.apple.imageplaygroundd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss imageplaygroundd

Seen it use too much CPU, or know what is missing here? [Open an issue about imageplaygroundd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=imageplaygroundd%3A%20&process=imageplaygroundd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22imageplaygroundd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/imageplaygroundd.md)
