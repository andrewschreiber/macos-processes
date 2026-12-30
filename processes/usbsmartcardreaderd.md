---
name: "usbsmartcardreaderd"
summary: "Apple's built-in USB driver that lets macOS and apps use CCID smart card readers and security keys acting as smart cards."
summary_basis: reported
path: "/System/Library/CryptoTokenKit/usbsmartcardreaderd.slotd/Contents/MacOS/usbsmartcardreaderd"
kind: daemon
launchd_labels: ["com.apple.usbsmartcardreaderd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usbsmartcardreaderd

Apple's built-in USB driver that lets macOS and apps use CCID smart card readers and security keys acting as smart cards.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | USB smart card readers, Smart card login, YubiKey PIV and OpenPGP smart card functions, Apps that use CryptoTokenKit or PC/SC |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about usbsmartcardreaderd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbsmartcardreaderd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbsmartcardreaderd%3A%20&process=usbsmartcardreaderd) |

## What it does

This CryptoTokenKit slot driver runs as root and, according to an Apple engineer, uses the IOUSBHost framework. One developer found that it claims every CCID interface as soon as a reader is plugged in, so other programs cannot open that interface directly.

**History.** The open source CCID driver's author reports that Apple's driver was off by default in macOS 13, on in 14.0, off again in 14.1, and on in 26 and 27.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usbsmartcardreaderd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CryptoTokenKit/usbsmartcardreaderd.slotd/Contents/MacOS/usbsmartcardreaderd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- CCID readers lose smart card support in macOS: CryptoTokenKit and PC/SC apps, smart card login and YubiKey PIV stop working until it returns. ([reported](https://github.com/alc6/ccid-rs))

## Why it gets busy

- A USB smart card reader is plugged in. launchd starts the daemon only when a CCID interface appears. ([reported](https://github.com/alc6/ccid-rs))

**Normal or not?** One developer's tests on macOS 27.2 found that launchd starts it only when a CCID interface appears, such as a reader or a YubiKey.

## What you can do

- If a reader or card fails with Apple's driver, switch to the bundled open source one: sudo defaults write /Library/Preferences/com.apple.security.smartcard useIFDCCID -bool yes. Unplug the reader, restart, then replug it. **Risk:** Affects the whole Mac; described as a temporary workaround. To undo, set the key to no, restart and replug the reader. ([reported](https://t1t.gitbook.io/t1c-js-guide-v3/miscellaneous/troubleshooting/mac-osx-sonoma-and-higher-smart-card-reader-issue))
- For Secure PIN Entry on a pinpad reader, use the open source CCID driver, as its author recommends for macOS 27. **Risk:** The bundled version is still 1.5.1 (November 2022); readers added since may need a newer one. ([reported](https://blog.apdu.fr/posts/2026/09/macos-golden-gate-and-smart-cards-status/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 9, among them private user data (1), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.private.ctk.slot-type`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.backgroundtaskmanagement.manage`, `com.apple.security.app-sandbox`, `com.apple.security.device.usb`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`

</details>

## Files

- `/Library/Preferences/com.apple.security.smartcard.plist`: Its useIFDCCID key selects the driver. Without the key, Apple's driver is used, except on macOS 14.1, where the default was reported as reversed. ([source](https://blog.apdu.fr/posts/2023/11/apple-own-ccid-driver-in-sonoma/))

## launchd jobs

- `com.apple.usbsmartcardreaderd` (daemon): `/System/Library/LaunchDaemons/com.apple.usbsmartcardreaderd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple's own CCID driver in Sonoma](https://blog.apdu.fr/posts/2023/11/apple-own-ccid-driver-in-sonoma/) (blog.apdu.fr, 2023-11-13): The open source driver's author compares both drivers and shows how to check, switch and log them.
2. [alc6/ccid-rs: Pure-Rust host driver for USB CCID smart-card readers](https://github.com/alc6/ccid-rs) (GitHub): Tests on macOS 27.2 of how it starts, claims readers and responds to being stopped.
3. [macOS Golden Gate and smart cards status](https://blog.apdu.fr/posts/2026/09/macos-golden-gate-and-smart-cards-status/) (blog.apdu.fr, 2026-09-30): Status on macOS 27, with a retest of the SCardControl() problem.
4. [macOS Tahoe and smart cards status](https://blog.apdu.fr/posts/2025/10/macos-tahoe-and-smart-cards-status/) (blog.apdu.fr, 2025-10-02): Status on macOS 26, with a pointer to bugs found since Sonoma.
5. [Use CCID interface instead of CryptoTokenKit API](https://developer.apple.com/forums/thread/803636) (Apple Developer Forums, 2025-10): An Apple engineer explains which API the driver uses and how a developer can reach a reader directly.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss usbsmartcardreaderd

Seen it use too much CPU, or know what is missing here? [Open an issue about usbsmartcardreaderd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbsmartcardreaderd%3A%20&process=usbsmartcardreaderd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbsmartcardreaderd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usbsmartcardreaderd.md)
