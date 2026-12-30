---
name: "translationd"
summary: "Daemon that enables Apple's Translation features on the Mac, according to Apple's manual page."
summary_basis: documented
path: "/System/Library/Frameworks/Translation.framework/translationd"
kind: agent
launchd_labels: ["com.apple.translationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# translationd

Daemon that enables Apple's Translation features on the Mac, according to Apple's manual page.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/translationd)

## Why it gets busy

- Probably when an app translates text on the Mac: Apple says its Translation API uses on-device models, and this process has Neural Engine and GPU entitlements. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2024/10117/), inferred)
- Probably while languages download, which Apple says continues in the background even after the user leaves the app that started it. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2024/10117/), inferred)

## What you can do

- To remove unused languages, open System Settings \> General \> Language & Region \> Translation Languages and click Remove next to each one. **Risk:** Those languages will not work offline until downloaded again. ([support.apple.com](https://support.apple.com/guide/mac-help/mchldd8b3c15), documented)
- To translate on the Mac even when it is online, download the languages you need in Translation Languages, then select On-Device Mode. **Risk:** Apple says offline translations may be less accurate; Siri and Safari still translate online. ([support.apple.com](https://support.apple.com/guide/mac-help/mchldd8b3c15), documented)

## Is translationd a virus?

The genuine translationd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.translationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Translation.framework/translationd`.

## Can I disable translationd?

- Probably system Translate features and translation in apps that use Apple's Translation framework. (inferred)

## What does translationd do?

This launchd agent in Apple's Translation framework runs as the logged-in user and offers two Mach services, com.apple.translation.text and com.apple.translationd, probably so that apps can request translations. Its entitlements cover the Neural Engine, model assets and outgoing network connections.

**Starts.** On demand.

**Connected with.** Translate command for selected text, Translation of webpages in Safari, Translation Languages in Language & Region settings, Third-party apps that use Apple's Translation framework.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27. In 13 at `/System/Library/PrivateFrameworks/Translation.framework/translationd`
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 45, among them protected system storage (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.translation.text`, `com.apple.translationd`.
- **Network:** Probably contacts Apple to translate text online and download languages. Apple says its servers can process translations unless On-Device Mode is selected, and that Siri and Safari always translate online. No source found lists the hosts.

<details><summary>All 45 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.networking.multicast`
- `com.apple.developer.networking.multipath_extended`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `abs-client`
- `application-identifier`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.aned.private.processModelShare.allow`
- `com.apple.aned.private.secondaryANECompilerServiceAccess.allow`
- `com.apple.assistant.dictation.prerecorded`
- `com.apple.assistant.settings`
- `com.apple.coreaudio.allow-opus-codec`
- `com.apple.mkb.usersession.info`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.coreaudio.borrowaudiosession.allow`
- `com.apple.private.coreaudio.mxsessionPropertyPipe`
- `com.apple.private.e5rt.sharing-e5-bundles-allowed`
- `com.apple.private.feedbacklogger`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.speech.synthesis.custom.voices.allow`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.ane-client`
- `com.apple.security.ts.asset-access`
- `com.apple.security.ts.opengl-or-metal`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.tmpdir`
- `com.apple.siri.analytics.assistant`
- `com.apple.trial.client`
- `com.apple.voiced.can-dump-audio`
- `fairplay-client`
- `platform-application`

</details>

## launchd jobs

- `com.apple.translationd` (agent): `/System/Library/LaunchAgents/com.apple.translationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about translationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=translationd%3A%20&process=translationd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22translationd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
