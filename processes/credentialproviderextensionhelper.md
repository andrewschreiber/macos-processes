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

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Password AutoFill, Third-party password manager extensions, Passkeys, AutoFill & Passwords in System Settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about CredentialProviderExtensionHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CredentialProviderExtensionHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CredentialProviderExtensionHelper%3A%20&process=CredentialProviderExtensionHelper) |

## What it does

This sandboxed XPC service in Apple's private SafariFoundation framework asks PlugInKit for extensions of the type com.apple.authentication-services-credential-provider-ui. Its entitlements also cover credential identities and a protected storage class named CredentialProviders; Apple has no man page for it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafariFoundation.CredentialProviderExtensionHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SafariFoundation.framework/Versions/A/XPCServices/CredentialProviderExtensionHelper.xpc/Contents/MacOS/CredentialProviderExtensionHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- AutoFill probably could not find third-party password managers or offer their passwords and passkeys. (inferred)

**Supported way to turn it off.** System Settings \> General \> AutoFill & Passwords. Under "AutoFill from", turn off a password app to stop AutoFill from using it; no source says this stops the process.

## Why it gets busy

- It searches for credential provider extensions, as a developer's macOS 26.5 log shows. ([reported](https://developer.apple.com/forums/thread/828372))

## What it can reach

- **Entitlements:** 9, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.CredentialProviders`

**Other:** `com.apple.authentication-services.access-credential-identities`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.runningboard.process-state`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.sbpl`, `platform-application`, `seatbelt-profiles`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AutoFill extension loading woes](https://developer.apple.com/forums/thread/828372) (Apple Developer Forums, 2026-06): Shows the helper's discovery log on macOS 26.5, with an Apple engineer's reading; the problem stays unsolved.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss CredentialProviderExtensionHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about CredentialProviderExtensionHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CredentialProviderExtensionHelper%3A%20&process=CredentialProviderExtensionHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CredentialProviderExtensionHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/credentialproviderextensionhelper.md)
