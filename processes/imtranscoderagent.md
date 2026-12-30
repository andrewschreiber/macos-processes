---
name: "IMTranscoderAgent"
summary: "Probably prepares and converts photos, audio and other attachments for Messages, outside the Messages app."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/IMTranscoding.framework/XPCServices/IMTranscoderAgent.xpc/Contents/MacOS/IMTranscoderAgent"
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

# IMTranscoderAgent

Probably prepares and converts photos, audio and other attachments for Messages, outside the Messages app.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Messages, iMessage attachments |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about IMTranscoderAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMTranscoderAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMTranscoderAgent%3A%20&process=IMTranscoderAgent) |

## What it does

This XPC service in Apple's private IMTranscoding framework links ImageIO and has entitlements for AMR audio encoding and decoding and protected Messages storage. Google Project Zero reported in 2021 that on iOS it handled received files with a .gif extension, outside the BlastDoor sandbox.

**History.** On iOS, Apple limited its image formats in 14.8.1 and removed its GIF code in 15.0, according to Google Project Zero. No source found gives the matching macOS versions.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.imtranscoding.IMTranscoderAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IMTranscoding.framework/XPCServices/IMTranscoderAgent.xpc/Contents/MacOS/IMTranscoderAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Messages attachments that need conversion would probably fail to send or prepare. (inferred)

## Why it gets busy

- Probably when Messages sends or receives attachments that need conversion, such as large photos. No measurements were found. (inferred)

## What it can reach

- **Entitlements:** 15, among them protected system storage (4). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Messages`, `com.apple.private.security.storage.MessagesEscrow`, `com.apple.private.security.storage.MessagesMetaData`, `com.apple.private.security.storage.PassKit`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.coreaudio.allow-amr-decode`, `com.apple.coreaudio.allow-amr-encode`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.message-payload-provider.host`, `com.apple.pac.shared_region_id`, `com.apple.private.allow-explicit-graphics-priority`, `com.apple.private.attribution.usage-reporting-only.implicitly-assumed-identity`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## Security history

- [CVE-2021-30860](https://support.apple.com/en-us/103147), fixed in macOS Big Sur 11.6: Processing a maliciously crafted PDF may lead to arbitrary code execution. Apple was aware of a report of active exploitation. Citizen Lab tied the exploit files to IMTranscoderAgent crashes on a phone. Apple names the component CoreGraphics, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [A deep dive into an NSO zero-click iMessage exploit](https://projectzero.google/2021/12/a-deep-dive-into-nso-zero-click.html) (Google Project Zero, 2021-12-15): Explains how it handled received GIF files on iOS and what Apple changed.
2. [FORCEDENTRY: NSO Group iMessage Zero-Click Exploit Captured in the Wild](https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/) (Citizen Lab, 2021-09-13): Original report linking its crashes to malicious attachments, with affected Mac versions.
3. [FORCEDENTRY: Sandbox Escape](https://projectzero.google/2022/03/forcedentry-sandbox-escape.html) (Google Project Zero, 2022-03-31): Covers its iOS sandbox and how attackers escaped it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss IMTranscoderAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about IMTranscoderAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMTranscoderAgent%3A%20&process=IMTranscoderAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMTranscoderAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/imtranscoderagent.md)
