---
name: "com.apple.SafariPlatformSupport.Helper"
summary: "Helps macOS offer AutoFill in apps, such as one-time codes and passwords, starting on demand when a text field is used."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/SafariPlatformSupport.framework/Versions/A/XPCServices/com.apple.SafariPlatformSupport.Helper.xpc/Contents/MacOS/com.apple.SafariPlatformSupport.Helper"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.SafariPlatformSupport.Helper

Helps macOS offer AutoFill in apps, such as one-time codes and passwords, starting on demand when a text field is used.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | AutoFill in apps, One-time verification codes, Passwords and passkeys |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.SafariPlatformSupport.Helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.SafariPlatformSupport.Helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.SafariPlatformSupport.Helper%3A%20&process=com.apple.SafariPlatformSupport.Helper) |

## What it does

App developers report that it appears in Activity Monitor as "AutoFill (app name)"; it is an XPC service in Apple's private SafariPlatformSupport framework, started by launchd and not a child process of the app. Its entitlements cover keychain groups, passkey AutoFill, Safari history and password breach checks, which fits password work, but Apple does not describe the process publicly.

**History.** Developers report per-app helpers from macOS 26, which extended AutoFill of codes from Messages and Mail to all Mac apps. No source found says when the process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariPlatformSupport.Helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SafariPlatformSupport.framework/Versions/A/XPCServices/com.apple.SafariPlatformSupport.Helper.xpc/Contents/MacOS/com.apple.SafariPlatformSupport.Helper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably AutoFill suggestions for one-time codes and saved passwords in the helper's app. (inferred)

**Supported way to turn it off.** System Settings \> General \> AutoFill & Passwords \> AutoFill Passwords and Passkeys controls password AutoFill. No source confirms that it stops the helper from starting.

## Why it gets busy

- A text field gets focus in an app on macOS 26 or later, which starts a helper with its own memory and threads. ([reported](https://github.com/your-moon/tern/issues/82))
- Helpers outlive their app and add up over repeated launches. One report on macOS 26.2 measured about 43 MB for a helper. ([reported](https://github.com/caitlynmeeks/darkride-interface/issues/29))
- The AutoFill completion list service restarts in a loop. In one macOS 26.5 report, the CPU load was in the app's main thread. ([reported](https://github.com/manaflow-ai/cmux/issues/5946))

**Normal or not?** Reports describe one helper per app. Copies that remain after the app quits are a reported macOS 26 problem, seen with several apps.

## What you can do

- For app developers: set NSAutoFillRequiresTextContentTypeForOneTimeCodeOnMac to true in Info.plist. The Rover developers say macOS then no longer starts this helper for their app. **Risk:** Only fields explicitly marked for one-time codes get code AutoFill in that app. ([reported](https://github.com/roverlab/rover/releases/tag/v1.0.11))
- Start an affected app with the argument -NSAutoFillHeuristicsEnabled NO. One report on macOS 26.2 says this prevents the helper. **Risk:** No AutoFill in that app, including sign-in passwords. ([reported](https://github.com/caitlynmeeks/darkride-interface/issues/29))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`.
- **Entitlements:** 53, among them private user data (2), protected system storage (1), credentials and keys (5), kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`, `com.apple.private.corewifi.keychain`, `com.apple.private.keychain.inet_expansion_fields`, `com.apple.private.keychain.kcsharing.client`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch.internal`

**Network and iCloud:** `com.apple.private.networkserviceproxy`, `com.apple.security.network.client`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.ahp`, `com.apple.appleaccount.identity.read`, `com.apple.authentication-services.access-credential-identities`, `com.apple.authentication-services.app-passkey-autofill`, `com.apple.authkit.client.private`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.people`, `com.apple.developer.usernotifications.time-sensitive`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.Safari.History`, `com.apple.private.Safari.PasswordBreachHelper`, `com.apple.private.accounts.allaccounts`, `com.apple.private.airdrop.client`, `com.apple.private.applemediaservices`, `com.apple.private.associated-domains`, `com.apple.private.biome.read-write`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corewifi`, `com.apple.private.email`, `com.apple.private.familycircle`, `com.apple.private.feedback.drafting`, `com.apple.private.imcore.imagent`, `com.apple.private.octagon`, `com.apple.private.personas.no.inherit`, `com.apple.private.safari.automatic-password-change`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.privatecloudcompute.bundleIdentifierOverride`, `com.apple.privatecloudcompute.knownRateLimits`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.apple-events`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.sharing.DeviceDiscovery`, `com.apple.sharing.Services`

</details>

## Management profile keys

- `allowPasswordAutoFill (com.apple.applicationaccess)`: If false, turns off saved password prompts in Safari and apps, and strong password suggestions. macOS 10.14 or later. Apple does not say whether it stops this helper. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[macOS\] Process 'AutoFill' did not close when Kitty quitted](https://github.com/kovidgoyal/kitty/issues/9299) (GitHub, 2025-12-17): The kitty developer tests two changes that do not stop the helper, and lists other affected apps.
2. [\[Bug\]: macOS 27: window freezes for good after an AutoFill exception in NSAutoFillHeuristicController; process left suspended](https://github.com/stablyai/orca/issues/49007) (GitHub, 2026-11-25): Stack analysis of an app freeze in AutoFill code on macOS 27; ending the helper did not help.
3. [cmux NIGHTLY 0.64.14: ~100% CPU from Safari autofill completion-list view-service crash/respawn loop on main thread (SPSafariPlatformSupport)](https://github.com/manaflow-ai/cmux/issues/5946) (GitHub, 2026-06-12): Samples of an app's CPU loop on macOS 26.5 while the AutoFill view service kept ending.
4. [macOS: each client launch leaves VideoToolbox and AutoFill helper processes running after quit](https://github.com/caitlynmeeks/darkride-interface/issues/29) (GitHub, 2026-10-25): Measures leftover helpers on macOS 26.2 and tests a launch argument that prevents them.
5. [macos: opt out of one-time-code AutoFill, which starts an extra helper process](https://github.com/your-moon/tern/issues/82) (GitHub, 2026-10-14): Shows the helper in Activity Monitor and how an app opts out.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss com.apple.SafariPlatformSupport.Helper

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.SafariPlatformSupport.Helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.SafariPlatformSupport.Helper%3A%20&process=com.apple.SafariPlatformSupport.Helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.SafariPlatformSupport.Helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.safariplatformsupport.helper.md)
