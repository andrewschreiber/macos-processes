---
name: "IMTransferAgent"
summary: "Downloads and decrypts photos and other attachments for iMessage, and takes part in sending them from the Mac."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/IMTransferServices.framework/IMTransferAgent.app/Contents/MacOS/IMTransferAgent"
kind: agent
launchd_labels: ["com.apple.imcore.imtransferagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IMTransferAgent

Downloads and decrypts photos and other attachments for iMessage, and takes part in sending them from the Mac.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Messages, iMessage photos, videos and file attachments |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about IMTransferAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMTransferAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMTransferAgent%3A%20&process=IMTransferAgent) |

## What it does

Google Project Zero studied the iOS version. There, imagent tells IMTransferAgent to download and decrypt an attachment from iCloud after the message itself has been parsed. On the Mac it is a per-user launchd agent inside the private IMTransferServices framework. Mac users also link it to failed sending: one could send pictures again after a firewall stopped blocking it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.imtransferservices.IMTransferAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IMTransferServices.framework/IMTransferAgent.app/Contents/MacOS/IMTransferAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.68 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Sending pictures and PDFs in Messages failed for a user whose firewall blocked it. ([reported](https://web.archive.org/web/20261119113059/https://discussions.apple.com/thread/8029128), not rechecked)
- Incoming iMessage attachments would probably not download. ([inferred](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html))

## Why it gets busy

- Receiving an iMessage that has an attachment. ([reported](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html))
- Sending photos or files in Messages; large files probably mean longer network use. ([inferred](https://support.apple.com/en-sg/guide/security/sec70e68c949/web))

## What you can do

- If pictures do not send or arrive, check whether a firewall such as Little Snitch blocks IMTransferAgent, and allow its outgoing connections to port 443. One user could then send images and PDFs again, but had also deleted the local Messages folder. **Risk:** Opens your firewall to this process, so limit the rule to it and the port. Do not delete the Messages folder as a first step: it holds local message history. ([reported](https://web.archive.org/web/20261119113059/https://discussions.apple.com/thread/8029128), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 32, among them private user data (1), protected system storage (4), Network and iCloud (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.imtransferservices.IMTransferAgent`.
- **Network:** Transfers iMessage attachments to and from iCloud servers; Apple says they are encrypted before upload. A Mac user reported that it needs outgoing port 443 (HTTPS).

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.Messages`, `com.apple.private.security.storage.MessagesEscrow`, `com.apple.private.security.storage.MessagesMetaData`, `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.private.dark-wake-network-reachability`, `com.apple.private.ids.region-store`

**Other:** `com.apple.CommCenter.fine-grained`, `com.apple.application-identifier`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.developer.usersafety.client`, `com.apple.mediaanalysisd.client`, `com.apple.message-payload-provider.host`, `com.apple.pac.shared_region_id`, `com.apple.private.attribution.usage-reporting-only.implicitly-assumed-identity`, `com.apple.private.dark-wake-push`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.imcore.imtranscoderservice`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.usersafety.service`

</details>

## Files

- `~/Library/Messages/Attachments`: Third-party documentation lists this folder as a default allowed location for Messages attachments; that this process writes them here is inferred from its role. ([source](https://docs.openclaw.ai/channels/imessage/media))

## launchd jobs

- `com.apple.imcore.imtransferagent` (agent): `/System/Library/LaunchAgents/com.apple.imtransferagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Clipping Wings: Our Analysis of a Pegasus Spyware Sample](https://iverify.com/blog/clipping-wings-our-analysis-of-a-pegasus-spyware-sample) (iVerify, 2024-03-25): For defenders: how its records in an iPhone backup helped date the arrival of malicious attachments.
2. [A Look at iMessage in iOS 14](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html) (Google Project Zero, 2021-01-28): Shows its place in the iOS iMessage pipeline, next to imagent, apsd and BlastDoor.
3. [Macbook won't send pictures through iMessage anymore](https://web.archive.org/web/20261119113059/https://discussions.apple.com/thread/8029128) (Apple Community, archived copy): A user traces failed picture sending to a firewall block.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss IMTransferAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about IMTransferAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMTransferAgent%3A%20&process=IMTransferAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMTransferAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/imtransferagent.md)
