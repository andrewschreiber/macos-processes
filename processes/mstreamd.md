---
name: "mstreamd"
summary: "Handles Shared Albums for Photos. Its man page also lists My Photo Stream, a service Apple shut down in 2023."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/MediaStream.framework/Versions/A/Support/mstreamd"
kind: agent
launchd_labels: ["com.apple.mediastream.mstreamd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mstreamd

Handles Shared Albums for Photos. Its man page also lists My Photo Stream, a service Apple shut down in 2023.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Photos, Shared Albums in iCloud, My Photo Stream (shut down in 2023) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mstreamd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mstreamd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mstreamd%3A%20&process=mstreamd) |

## What it does

This launchd agent runs as the logged-in user and is part of Apple's private MediaStream framework; its man page points to cloudphotod and photolibraryd as related. Its entitlements also cover contacts and Photos storage.

**History.** The man page is dated December 18, 2018. Apple shut down My Photo Stream on July 26, 2023.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mediastream.mstreamd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MediaStream.framework/Versions/A/Support/mstreamd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shared Albums on this Mac would probably stop updating, because the man page makes mstreamd responsible for them. ([inferred](https://keith.github.io/xcode-man-pages/mstreamd.8.html))

**Supported way to turn it off.** Photos \> Settings \> iCloud \> Shared Albums (deselect the checkbox)

## Why it gets busy

- Opening a shared album while iCloud is still syncing, seen by one writer on the macOS Catalina beta in 2019. ([reported](https://ihowto.tips/en/macos/overload-cpu-macos-catalina-mstreamd-howto-fix.html))
- Right after a macOS installation; the same writer says the load usually ends over time. ([reported](https://ihowto.tips/en/macos/overload-cpu-macos-catalina-mstreamd-howto-fix.html))

**Normal or not?** One writer did not find it running on a macOS 26.6 Mac that uses no Shared Albums. Another says high load after a macOS installation usually ends over time. Both are single observations.

## What you can do

- If you do not use Shared Albums on this Mac, deselect Shared Albums in Photos \> Settings \> iCloud. That this lowers mstreamd's load is an inference from its documented role. **Risk:** No shared albums on this Mac; they stay on your other devices that have the feature on. ([inferred](https://support.apple.com/guide/photos/pht013f36be9))
- Force quit mstreamd in Activity Monitor, as one writer suggests for high CPU use on the Catalina beta. **Risk:** Not a lasting fix; the writer says it starts again after a Mac restart. ([reported](https://ihowto.tips/en/macos/overload-cpu-macos-catalina-mstreamd-howto-fix.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`, photos.
- **Entitlements:** 39, among them private user data (5), protected system storage (1), credentials and keys (1), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** `com.apple.mediastream.mstreamd.sharing.push-dev`, `com.apple.mediastream.mstreamd.sharing.push-prod`, `com.apple.mediastream.sharing`.
- **Network:** Probably connects to Apple's iCloud and push notification services, inferred from its entitlements (network client, iCloud services, push, IDS messaging). No source found lists its server names.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.photos.service.internal.cloud`, `com.apple.private.photos.service.mediaconversion`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Photos`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.security.network.client`

**Other:** `abs-client`, `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.coreduetd.allow`, `com.apple.photos.bourgeoisie`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.communicationsfilter`, `com.apple.private.corerecents`, `com.apple.private.followup`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.springboard.opensensitiveurl`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.mediastream.mstreamd` (agent): `/System/Library/LaunchAgents/com.apple.mediastream.mstreamd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What Is photolibraryd on Mac? The Photos Library Agent](https://coreguard.app/insights/what-is-photolibraryd-mac/) (coreguard.app, 2026-08-13): Compares Photos background processes on macOS 26.6; the publisher sells a Mac monitoring app.
2. [Overload CPU macOS Catalina - mstreamd \[HowTo Fix\]](https://ihowto.tips/en/macos/overload-cpu-macos-catalina-mstreamd-howto-fix.html) (ihowto.tips, 2019-07-12): Old first-hand report of high CPU use on the Catalina beta, with no reader confirmation.
3. [mstreamd(8)](https://keith.github.io/xcode-man-pages/mstreamd.8.html) (keith.github.io, 2018-12-18): Web copy of the man page, the only Apple description of this process found.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss mstreamd

Seen it use too much CPU, or know what is missing here? [Open an issue about mstreamd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mstreamd%3A%20&process=mstreamd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mstreamd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mstreamd.md)
