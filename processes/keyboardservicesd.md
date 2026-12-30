---
name: "keyboardservicesd"
summary: "Probably manages your text replacements, short typed codes that expand into longer text, and syncs them through iCloud."
summary_basis: inferred
path: "/usr/libexec/keyboardservicesd"
kind: agent
launchd_labels: ["com.apple.keyboardservicesd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# keyboardservicesd

Probably manages your text replacements, short typed codes that expand into longer text, and syncs them through iCloud.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Text Replacements in System Settings \> Keyboard, iCloud sync of text replacements between Mac, iPhone and iPad |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about keyboardservicesd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22keyboardservicesd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=keyboardservicesd%3A%20&process=keyboardservicesd) |

## What it does

This launchd agent runs for the logged-in user and offers text replacements to other processes. Its job also registers a Data Delivery Services asset service, whose content is not publicly explained.

**History.** In September 2017 Apple told John Gruber of Daring Fireball that text replacement sync was moving to CloudKit for macOS 10.13 High Sierra and iOS 11; in December 2017 he reported that the change had arrived. Neither report names the process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.keyboardservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/keyboardservicesd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Text replacements would probably stop syncing with your other Apple devices. (inferred)
- Apps that request text replacements may not get them. (inferred)

## Why it gets busy

- Text replacements changed on this Mac or another device, probably starting an iCloud sync. (inferred)

## What you can do

- If text replacements do not sync, check that iCloud Drive is set up and every device uses the same Apple Account. **Risk:** May also affect other iCloud data on that device; the Apple page does not mention this. ([documented](https://support.apple.com/en-au/guide/mac-help/mchl2a7bd795/27/mac/27))
- First back up your entries: in System Settings \> Keyboard \> Text Replacements, select all and drag them to the desktop. Drag the file back to import it. **Risk:** Anyone who gets the exported property list file can read your entries, for example in TextEdit. ([documented](https://support.apple.com/en-au/guide/mac-help/mchl2a7bd795/27/mac/27))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 17, among them private user data (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.DataDeliveryServices.AssetService`, `com.apple.KeyboardServices.TextReplacementService`, `com.apple.keyboardServices.textReplacementServer.aps`.
- **Network:** Its CloudKit, push notification and account access entitlements suggest, though no traffic was observed, that it syncs text replacements with Apple's iCloud servers and receives push notices about changes.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.systemService`

**Other:** `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.developer.ubiquity-container-identifiers`, `com.apple.keyboardservices.textreplacement.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## Files

- `~/Library/KeyboardServices/TextReplacements.db`: SQLite database of text replacements, according to a developer forum answer; its link to this process is inferred. ([source](https://developer.apple.com/forums/thread/765688))

## launchd jobs

- `com.apple.keyboardservicesd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.keyboardservicesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS High Sierra and iOS 11 May Fix Long-Standing Sync Issues With iCloud Text Replacements \[Update: Soon\]](https://www.macrumors.com/2017/09/27/icloud-text-replacements-sync-issue) (MacRumors, 2017-09-27): Explains why text replacement sync was unreliable and its move to CloudKit, without naming the process.
2. [Text Replacement preferences are not exportabe, is there a PLIST file or similar that stores these values?](https://developer.apple.com/forums/thread/765688) (Apple Developer Forums, 2024-10): Shows where the text replacement database is and how to read it into a CSV file.
3. [Keyboardservicesd using memory](https://developer.apple.com/forums/thread/50426) (Apple Developer Forums): A Sierra user reports memory growth to about 29 GB. Seen only as a search excerpt; the page did not load.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss keyboardservicesd

Seen it use too much CPU, or know what is missing here? [Open an issue about keyboardservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=keyboardservicesd%3A%20&process=keyboardservicesd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22keyboardservicesd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/keyboardservicesd.md)
