---
name: "TGOnDeviceInferenceProviderService"
summary: "Runs Apple's on-device language model for apps, the fm command and Apple Intelligence features."
summary_basis: reported
path: "/System/Library/ExtensionKit/Extensions/TGOnDeviceInferenceProviderService.appex/Contents/MacOS/TGOnDeviceInferenceProviderService"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TGOnDeviceInferenceProviderService

Runs Apple's on-device language model for apps, the fm command and Apple Intelligence features.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple Intelligence, Apps that use the Foundation Models framework, fm command in Terminal |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about TGOnDeviceInferenceProviderService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TGOnDeviceInferenceProviderService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TGOnDeviceInferenceProviderService%3A%20&process=TGOnDeviceInferenceProviderService) |

## What it does

This ExtensionKit extension, not a launchd job, links the private TokenGenerationInference and ModelManagerServices frameworks and has entitlements for the Apple Neural Engine, the model catalog and protected generative model storage. An Apple engineer says the system shares one centrally managed model between all Apple Intelligence features, so an app that uses it gains little memory itself.

**History.** A Mac user asked about it on a forum on February 5, 2025; no source found says which version introduced it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tgondeviceinferenceproviderservice"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/TGOnDeviceInferenceProviderService.appex/Contents/MacOS/TGOnDeviceInferenceProviderService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apple Intelligence features and apps that need the on-device model would probably get no answer. (inferred)
- The fm command would probably fail for on-device requests. (inferred)

## Why it gets busy

- A request arrives, and the service loads the model to answer it. ([reported](https://mac.install.guide/terminal/fm-command))
- An app asks for structured output (guided generation). A developer saw some of these requests run far longer than normal on macOS 27.0 betas 5 to 8 and the release candidate. ([reported](https://developer.apple.com/forums/thread/843310), not rechecked)
- Memory grows over several days, even with Apple Intelligence off, in one user's report about iOS 27.0, not macOS. ([reported](https://developer.apple.com/forums/thread/848190), not rechecked)

**Normal or not?** One tester on a 16 GB M3 MacBook Air with macOS 27.0.1 saw two processes use about 450 MB together when idle and 650 MB while answering. Apple staff say the log line \\"Something is likely wrong with the tokenizer\\" can be ignored.

## What you can do

- Quit apps that use the on-device model one at a time and watch whether this process calms down. Stop fm serve if you started it. **Risk:** Loses any answer in progress. (inferred)
- For developers with slow structured output on macOS 27.0: Apple staff suggested adding "Respond in well formatted JSON." to the prompt or instructions. **Risk:** It changes the prompt and may not help. The developer who reported the problem saw no measurable difference. ([reported](https://developer.apple.com/forums/thread/843310), not rechecked)
- For developers: split a large Generable type into several smaller ones requested in separate sessions, as Apple staff also suggested. **Risk:** Needs code changes; the same developer still saw runaway requests. ([reported](https://developer.apple.com/forums/thread/843310), not rechecked)
- Turn off unused summaries: Messages \> Settings \> Summarize Messages, Mail \> Settings \> Viewing \> Summarize Message Previews, and System Settings \> Notifications \> Summarize Notifications. **Risk:** You lose those summaries, and no source confirms that this reduces the process's work. ([inferred](https://support.apple.com/en-cn/guide/mac-help/mchlb2e44f94/27/mac/27))

## What it can reach

- **Entitlements:** 41, among them protected system storage (2), credentials and keys (2), kernel and hardware (5). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.AppleIntelligencePlatform`, `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`

**Kernel and hardware:** `com.apple.private.iokit.kernel-memory-access`, `com.apple.private.kernel.work-interval`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`, `com.apple.system.diagnostics.iokit-properties`

**Other:** `application-identifier`, `com.apple.PerfPowerServices.data-donation`, `com.apple.aned.private.adapterWeight.allow`, `com.apple.aned.private.allow`, `com.apple.aned.private.processModelShare.allow`, `com.apple.appattest.spi`, `com.apple.developer.ane.increased-model-size-limit`, `com.apple.devicecheck.extension-client`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.modelcatalog.full-access`, `com.apple.private.MobileContainerManager.proxy`, `com.apple.private.ane.allow-set-client-hints`, `com.apple.private.ane.allow-share-coalition-hints`, `com.apple.private.ane.mappingMutableWeightsBuffer.allow`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.mach.vm-map`, `com.apple.private.memory.ownership_transfer`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.runningboard.assertions.foundationmodels`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [FoundationModels guided generation: empty token masks and severe slowdowns on macOS 27 betas 5, 6 and 7](https://developer.apple.com/forums/thread/843310) (Apple Developer Forums, 2026-08): Apple staff explain the log lines and suggest workarounds. The reporter tests them up to the release candidate.
2. [FoundationModels guided generation: empty token masks and slow structured output on macOS 27 betas 5, 6 and 7](https://developer.apple.com/forums/thread/843317) (Apple Developer Forums, 2026-08): Duplicate thread with request timings and the log stream command for the com.apple.tokengenerationcore subsystem.
3. [fm Command for Apple AI](https://mac.install.guide/terminal/fm-command) (Mac Install Guide, 2026): Measures idle and answering memory, and explains the fm command.
4. [TGOnDeviceInferenceProviderService consuming increasing RAM despite Apple Intelligence fully disabled (iOS 27.0)](https://developer.apple.com/forums/thread/848190) (Apple Developer Forums): One user reports memory growth over days on iOS 27.0, not macOS, with other processes killed.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss TGOnDeviceInferenceProviderService

Seen it use too much CPU, or know what is missing here? [Open an issue about TGOnDeviceInferenceProviderService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TGOnDeviceInferenceProviderService%3A%20&process=TGOnDeviceInferenceProviderService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TGOnDeviceInferenceProviderService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tgondeviceinferenceproviderservice.md)
