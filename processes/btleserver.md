---
name: "BTLEServer"
summary: "Handles Bluetooth Low Energy (LE) features, per its man page; developers report it passes LE keyboard, mouse and remote input to macOS."
summary_basis: documented
path: "/usr/sbin/BTLEServer"
kind: daemon
launchd_labels: ["com.apple.BTServer.le"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BTLEServer

Handles Bluetooth Low Energy (LE) features, per its man page; developers report it passes LE keyboard, mouse and remote input to macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Bluetooth, Bluetooth LE keyboards, mice and remotes, Siri Remote paired with a Mac |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about BTLEServer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BTLEServer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BTLEServer%3A%20&process=BTLEServer) |

## What it does

A root daemon started by the launchd job com.apple.BTServer.le, which also registers services for Bluetooth LE audio, logging, and accessory personalization. Independent research on macOS 27.2.1 found that it takes over a Siri Remote's input service, publishes it to macOS as virtual input devices, and hands the remote's audio only to Siri.

**History.** Its man page is dated March 7, 2016. No source found says which macOS version introduced it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BTLEServer"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/BTLEServer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Every Bluetooth LE device it serves disconnects, then reconnects after launchd restarts the process. ([reported](https://github.com/TINKPA/siri-remote-mic))

## Why it gets busy

- A Bluetooth LE input device sends reports, and the process checks each one's length before macOS sees it. ([reported](https://github.com/zfdang/remote-buddy/blob/main/docs/g9n9n-btleserver-log-recovery-design.md))
- The Siri button on a paired Siri Remote is pressed, which sends this process 50 audio notifications per second. ([reported](https://github.com/TINKPA/siri-remote-mic/blob/main/research/FINDINGS.md))

## What you can do

- If a connected Bluetooth LE remote's buttons do nothing, check the debug log for subsystem com.apple.bluetooth, category BTLEServer. A report logged without effect may have been dropped because its length does not match what the device declared. **Risk:** Diagnosis only. Log lines can contain raw button or key data, so share them with care; some values may show as private. ([reported](https://github.com/zfdang/remote-buddy/blob/main/docs/g9n9n-btleserver-log-recovery-design.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothPeripheral`.
- **Entitlements:** 56, among them private user data (6), protected system storage (1), kernel and hardware (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.BTLEAudioController.xpc`, `com.apple.BTLELoggingManager.xpc`, `com.apple.BTServer.le`, `com.apple.uarppersonalization.btleserver`.
- **Network:** It has the entitlement for outgoing network connections. No source found says what it connects to or why.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.healthkit`, `com.apple.private.healthkit.read_authorization_override`, `com.apple.private.healthkit.reality`, `com.apple.private.healthkit.source.default`, `com.apple.private.healthkit.write_authorization_override`, `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`

**Kernel and hardware:** `com.apple.hid.manager.user-access-device`, `com.apple.hid.manager.user-access-keyboard`, `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.AudioAccessoryServices`, `com.apple.BTServer.allowRestrictedServices`, `com.apple.BTServer.le.att`, `com.apple.Contacts.database-allow`, `com.apple.DiagnosticExtensions.BluetoothHeadset`, `com.apple.accessories.transport.allowauth`, `com.apple.accessoryupdater.uarp`, `com.apple.application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.bluetooth.custom.properties.writable`, `com.apple.bluetooth.pairedInfoSecurity`, `com.apple.bluetooth.system`, `com.apple.bulletinboard.observer`, `com.apple.corespeech.xpc`, `com.apple.corespeechd.activation`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.hardened-process`, `com.apple.developer.healthkit`, `com.apple.devicesharing.guest-user-mode-client`, `com.apple.donotdisturb.service`, `com.apple.private.CallHistory.read-write`, `com.apple.private.corespeech.xpc`, `com.apple.private.corespeechd.activation`, `com.apple.private.donotdisturb.behavior.resolution.client-identifiers`, `com.apple.private.donotdisturb.state.request.client-identifiers`, `com.apple.private.osanalytics.write-logs.allow`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.siri.activation`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.tmpdir`, `com.apple.siri.activation`, `com.apple.siri.external_request`, `com.apple.springboard.CFUserNotification`, `com.apple.symptom_diagnostics.report`, `com.apple.telephonyutilities.callservicesd`, `com.apple.uarp.endpoint.transport`, `com.apple.visualvoicemail.client`, `platform-application`

</details>

## launchd jobs

- `com.apple.BTServer.le` (daemon): `/System/Library/LaunchDaemons/com.apple.BTServer.le.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [G9N9N 0x011B 批次：report 2 被 BTLEServer 丢弃，普通按键全部收不到](https://github.com/brightac/remote-buddy/issues/1) (GitHub, 2026-11-18): Explains, in Chinese, why a paired remote's buttons do nothing: its firmware sends shorter reports than declared.
2. [g9n9n-btleserver-log-recovery-design.md](https://github.com/zfdang/remote-buddy/blob/main/docs/g9n9n-btleserver-log-recovery-design.md) (GitHub): Describes, in Chinese, the report length check and the bluetoothd and BTLEServer log lines.
3. [siri-remote-mic](https://github.com/TINKPA/siri-remote-mic) (GitHub, 2026): Research on Siri Remote audio handling. The tool needs SIP disabled; the page explains the risks.
4. [SiriSpy - iOS bug allowed apps to eavesdrop on your conversations with Siri](https://rambo.codes/posts/2022-10-25-sirispy-ios-bug-allowed-apps-to-eavesdrop) (rambo.codes, 2022-10-25): Covers a fixed 2022 Siri audio flaw that on macOS involved the companion BTLEServerAgent, not this daemon.
5. [\[Bug\]: G9N9N idle disconnect (reason 719) triggers ~8s connect/cancel polling loop that races with macOS BTLEServer on wake](https://github.com/zfdang/remote-buddy/issues/423) (GitHub, 2026-12-10): Shows how an app's repeated connection attempts can collide with the process and drop a waking remote.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss BTLEServer

Seen it use too much CPU, or know what is missing here? [Open an issue about BTLEServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BTLEServer%3A%20&process=BTLEServer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BTLEServer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/btleserver.md)
