---
name: "BTLEServerAgent"
summary: "Handles Bluetooth Low Energy features for the logged-in user, including AirPods audio for Siri and dictation."
summary_basis: documented
path: "/usr/sbin/BTLEServerAgent"
kind: agent
launchd_labels: ["com.apple.BTServer.le.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BTLEServerAgent

Handles Bluetooth Low Energy features for the logged-in user, including AirPods audio for Siri and dictation.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/btleserveragent)

## Why it gets busy

- Siri or dictation may be in use through AirPods. ([rambo.codes](https://www.rambo.codes/posts/2022-10-25-sirispy-ios-bug-allowed-apps-to-eavesdrop), inferred)

## Is BTLEServerAgent a virus?

The genuine BTLEServerAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.BTLEServerAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/BTLEServerAgent`.

## Can I disable BTLEServerAgent?

- Siri and dictation audio from AirPods would probably stop working. ([rambo.codes](https://www.rambo.codes/posts/2022-10-25-sirispy-ios-bug-allowed-apps-to-eavesdrop), inferred)

## What does BTLEServerAgent do?

This launchd agent offers two Mach services, one named com.apple.BTLEAudioController.xpc, and handles DoAP, the AirPods voice audio service, according to security researcher Guilherme Rambo. Its man page says only that it handles Bluetooth LE features and points to BTLEServer, a separate program.

**Starts.** On demand.

**Connected with.** Siri with AirPods, Dictation with AirPods, Bluetooth Low Energy accessories.

**History.** The man page is dated March 7, 2016. In August 2022 Guilherme Rambo reported that the agent did not check which programs requested AirPods audio; he says Apple's fix requires the com.apple.bluetooth.system entitlement. Apple's macOS Ventura 13 notes credit him for an AirPods audio flaw under Core Bluetooth, but do not name this process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothPeripheral`.
- **Entitlements:** 56, among them private user data (6), protected system storage (1), kernel and hardware (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.BTLEAudioController.xpc`, `com.apple.BTServer.le.agent`.

<details><summary>All 56 entitlements</summary>

**Private user data**

- `com.apple.private.healthkit`
- `com.apple.private.healthkit.read_authorization_override`
- `com.apple.private.healthkit.reality`
- `com.apple.private.healthkit.source.default`
- `com.apple.private.healthkit.write_authorization_override`
- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.CallHistory`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-device`
- `com.apple.hid.manager.user-access-keyboard`
- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.AudioAccessoryServices`
- `com.apple.BTServer.allowRestrictedServices`
- `com.apple.BTServer.le.att`
- `com.apple.Contacts.database-allow`
- `com.apple.DiagnosticExtensions.BluetoothHeadset`
- `com.apple.accessories.transport.allowauth`
- `com.apple.accessoryupdater.uarp`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.bluetooth.custom.properties.writable`
- `com.apple.bluetooth.pairedInfoSecurity`
- `com.apple.bluetooth.system`
- `com.apple.bulletinboard.observer`
- `com.apple.corespeech.xpc`
- `com.apple.corespeechd.activation`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.healthkit`
- `com.apple.devicesharing.guest-user-mode-client`
- `com.apple.donotdisturb.service`
- `com.apple.private.CallHistory.read-write`
- `com.apple.private.corespeech.xpc`
- `com.apple.private.corespeechd.activation`
- `com.apple.private.donotdisturb.behavior.resolution.client-identifiers`
- `com.apple.private.donotdisturb.state.request.client-identifiers`
- `com.apple.private.osanalytics.write-logs.allow`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.siri.activation`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.mobile-keybag-access`
- `com.apple.security.ts.tmpdir`
- `com.apple.siri.activation`
- `com.apple.siri.external_request`
- `com.apple.springboard.CFUserNotification`
- `com.apple.symptom_diagnostics.report`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.uarp.endpoint.transport`
- `com.apple.visualvoicemail.client`
- `platform-application`

</details>

## launchd jobs

- `com.apple.BTServer.le.agent` (agent): `/System/Library/LaunchAgents/com.apple.BTServerAgent.le.plist`

## Security history

- [CVE-2022-32945](https://support.apple.com/en-us/HT213488), fixed in macOS Ventura 13: An app may be able to record audio with paired AirPods. Apple does not name this process. The link comes from the write-up by the credited researcher, which does not cite this ID. Apple names the component Core Bluetooth, not this process.

## Discussion elsewhere

1. [SiriSpy - iOS bug allowed apps to eavesdrop on your conversations with Siri](https://www.rambo.codes/posts/2022-10-25-sirispy-ios-bug-allowed-apps-to-eavesdrop) (rambo.codes, 2022-10-25): The researcher's own account of the process, the flaw and Apple's fix.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about BTLEServerAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BTLEServerAgent%3A%20&process=BTLEServerAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BTLEServerAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
