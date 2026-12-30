---
name: "tracd"
summary: "Probably manages the trusted link between the Mac and secure accessories, such as a Magic Keyboard with Touch ID."
summary_basis: inferred
path: "/usr/libexec/tracd"
kind: daemon
launchd_labels: ["com.apple.tracd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tracd

Probably manages the trusted link between the Mac and secure accessories, such as a Magic Keyboard with Touch ID.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/tracd)

## Is tracd a virus?

The genuine tracd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.tracd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tracd`.

## Can I disable tracd?

- Touch ID on an external Magic Keyboard may stop pairing or working. No source confirms this for tracd. (inferred)

## What does tracd do?

This launchd daemon runs as root, is kept alive, offers the Mach service com.apple.TrustedAccessory.XPC, and has entitlements for protected input (HID) devices. Linux developers studying the Magic Keyboard with Touch ID traced a macOS "trusted-accessory daemon" but did not name tracd, so the match is an inference.

**Starts.** Restarted under conditions.

**Connected with.** Magic Keyboard with Touch ID (inferred).

**History.** A glossary copy posted in October 2022 already lists com.apple.tracd, so it is not new in macOS 27; no source found says when it first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2, among them kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.TrustedAccessory.XPC`.

<details><summary>All 2 entitlements</summary>

**Kernel and hardware**

- `com.apple.hid.manager.user-access-device`
- `com.apple.hid.manager.user-access-protected`

</details>

## launchd jobs

- `com.apple.tracd` (daemon): `/System/Library/LaunchDaemons/com.apple.tracd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Magic Keyboard with Touch ID: Touch ID channel on USB, trusted-accessory client and pairing relay](https://github.com/aurora-silicon/linux/pull/1810) (github.com, 2026-11-13): Describes how macOS 27 connects and pairs with the keyboard, without naming tracd.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about tracd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tracd%3A%20&process=tracd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tracd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
