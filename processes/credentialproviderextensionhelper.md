---
name: "CredentialProviderExtensionHelper"
summary: "Probably finds installed password manager extensions, so that Safari and system AutoFill can offer their passwords and passkeys."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SafariFoundation.framework/Versions/A/XPCServices/CredentialProviderExtensionHelper.xpc/Contents/MacOS/CredentialProviderExtensionHelper"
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

# CredentialProviderExtensionHelper

Probably finds installed password manager extensions, so that Safari and system AutoFill can offer their passwords and passkeys.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/credentialproviderextensionhelper)

## Why it gets busy

- It searches for credential provider extensions, as a developer's macOS 26.5 log shows. ([developer.apple.com](https://developer.apple.com/forums/thread/828372), reported)

## Is CredentialProviderExtensionHelper a virus?

The genuine CredentialProviderExtensionHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariFoundation.CredentialProviderExtensionHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SafariFoundation.framework/Versions/A/XPCServices/CredentialProviderExtensionHelper.xpc/Contents/MacOS/CredentialProviderExtensionHelper`.

## Can I disable CredentialProviderExtensionHelper?

- AutoFill probably could not find third-party password managers or offer their passwords and passkeys. (inferred)

**Supported way to turn it off.** System Settings \> General \> AutoFill & Passwords. Under "AutoFill from", turn off a password app to stop AutoFill from using it; no source says this stops the process.

## What does CredentialProviderExtensionHelper do?

This sandboxed XPC service in Apple's private SafariFoundation framework asks PlugInKit for extensions of the type com.apple.authentication-services-credential-provider-ui. Its entitlements also cover credential identities and a protected storage class named CredentialProviders; Apple has no man page for it.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Password AutoFill, Third-party password manager extensions, Passkeys, AutoFill & Passwords in System Settings.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 9, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.CredentialProviders`

**Other**

- `com.apple.authentication-services.access-credential-identities`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.runningboard.process-state`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.sbpl`
- `platform-application`
- `seatbelt-profiles`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [AutoFill extension loading woes](https://developer.apple.com/forums/thread/828372) (Apple Developer Forums, 2026-06): Shows the helper's discovery log on macOS 26.5, with an Apple engineer's reading; the problem stays unsolved.

## What is missing

How to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CredentialProviderExtensionHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CredentialProviderExtensionHelper%3A%20&process=CredentialProviderExtensionHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CredentialProviderExtensionHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
