---
name: "sociallayerd"
summary: "Draws private social details, such as contact names and photos, inside other apps without letting those apps read them."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/SocialLayer.framework/sociallayerd.app/Contents/MacOS/sociallayerd"
kind: agent
launchd_labels: ["com.apple.sociallayerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sociallayerd

Draws private social details, such as contact names and photos, inside other apps without letting those apps read them.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/sociallayerd)

## Why it gets busy

- Probably when an app displays Shared with You items, because the sharers' names and avatars are drawn outside the app. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2022/10094/), inferred)

## What you can do

- If the Messages in iCloud option or the Sync Now button is missing, check that sociallayerd, imagent and IMTransferAgent are turned on in the iCloud Drive options of your Apple account settings. Reports date from the macOS 12 era, and newer versions may not list them. **Risk:** Messages may start syncing with iCloud again on this Mac. User report, not Apple guidance. ([discussions.apple.com](https://web.archive.org/web/20261116213255/https://discussions.apple.com/thread/253738587), reported, not rechecked)
- If you do not want Messages content to appear in other apps, open Messages \> Settings \> Shared with You. Click Turn Off, or deselect single apps. **Risk:** Shared content disappears from those apps' Shared with You sections. No source says that this stops the process or its crashes. ([support.apple.com](https://support.apple.com/guide/messages/icht3126e98b/mac), documented)

## Is sociallayerd a virus?

The genuine sociallayerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sociallayerd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SocialLayer.framework/sociallayerd.app/Contents/MacOS/sociallayerd`.

## Can I disable sociallayerd?

- Contact names and photos that apps show through SocialLayer.framework would probably be missing. (inferred)
- Shared with You labels that show who sent an item would probably not appear, because Apple says they are drawn out of process. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2022/10094/), inferred)

**Supported way to turn it off.** Messages \> Settings \> Shared with You \> Turn Off. This turns off Shared with You only. No source says that it stops the process.

## What does sociallayerd do?

It generates the layers for SocialLayer.framework, and CoreAnimation renders them together with the app's own. It is a launchd agent that runs as the logged-in user, with entitlements that also cover Messages, contacts and iCloud sharing.

**Starts.** On demand.

**Connected with.** Shared with You, Messages, Names and photos of people who shared content, shown in other apps, Collaboration on shared iCloud items (inferred from entitlements).

**History.** First appeared in macOS 12.0 and iOS 15.0, according to the man page.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, `kTCCServiceLiverpool`.
- **Entitlements:** 36, among them private user data (2), credentials and keys (1), Network and iCloud (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.private.appintents.delegate.com.apple.sociallayerd`, `com.apple.sociallayerd`.
- **Network:** Probably Apple services only. Its entitlements cover iCloud (CloudKit) containers and sharing, Apple push notifications, and Apple's identity and messaging service (IDS). No source found lists actual connections.

<details><summary>All 36 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-extended-share-access`
- `com.apple.developer.icloud-services`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.registration`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.coreduetd.allow`
- `com.apple.developer.hardened-process`
- `com.apple.imagent`
- `com.apple.imcore.imagent`
- `com.apple.imdpersistence.IMDPersistenceAgent-GroupMetadata`
- `com.apple.imdpersistence.IMDPersistenceAgent-Syndication`
- `com.apple.private.CloudSharing.SPI`
- `com.apple.private.appleevents.allowedtosend`
- `com.apple.private.clouddocs.sharing-proxy`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.interstellar.data-access`
- `com.apple.private.messages.collaboration-initiate-send`
- `com.apple.private.sociallayer.highlights`
- `com.apple.proactive.PersonalizationPortrait.SocialHighlight`
- `com.apple.runningboard.assertions.sociallayer`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.mach-register.global-name`
- `com.apple.symptom_diagnostics.report`
- `com.apple.telephonyutilities.callservicesd`
- `platform-application`

</details>

## launchd jobs

- `com.apple.sociallayerd` (agent): `/System/Library/LaunchAgents/com.apple.sociallayerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. ['sociallayerd' exited unexpectedly.](https://web.archive.org/web/20261119124008/https://discussions.apple.com/thread/255104222) (Apple Community, 2023-09-03, archived copy): Has a macOS 13.5.1 crash report to compare with yours. The search excerpt showed no fix.
2. [Unknown crash of sociallayerd on Mac](https://web.archive.org/web/20261114003354/https://discussions.apple.com/thread/256335932) (Apple Community, archived copy): Repeated crash pop-ups on an M1 Pro Mac with macOS 26.5.2. Replies give general suggestions, not a cause.
3. [Add Shared with You to your app](https://developer.apple.com/videos/play/wwdc2022/10094/) (Apple Developer, 2022): Apple explains the privacy design of Shared with You, without naming sociallayerd.
4. [some messages not syncing to macbook](https://web.archive.org/web/20261116213255/https://discussions.apple.com/thread/253738587) (Apple Community, archived copy): A user restored the missing Messages in iCloud option by turning sociallayerd and related items back on.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about sociallayerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sociallayerd%3A%20&process=sociallayerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sociallayerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
