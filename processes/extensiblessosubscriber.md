---
name: "ExtensibleSSOSubscriber"
summary: "Probably applies Extensible Single Sign-On settings that an organization sends to a managed Mac through declarative device management."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ExtensibleSSOSubscriber.xpc/Contents/MacOS/ExtensibleSSOSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ExtensibleSSOSubscriber

Probably applies Extensible Single Sign-On settings that an organization sends to a managed Mac through declarative device management.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Extensible Single Sign-On, Platform SSO, Declarative device management |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about ExtensibleSSOSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ExtensibleSSOSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ExtensibleSSOSubscriber%3A%20&process=ExtensibleSSOSubscriber) |

## What it does

It is an XPC service inside Apple's private RemoteManagement framework. Its entitlements cover AppSSO configuration, a remote management subscriber role, and protected ExtensibleSSO storage. This suggests that it receives the Extensible SSO declaration and passes the settings to the system's single sign-on layer. Apple documents the declaration, but no page found in this research names the process.

**History.** Apple lists the declaration as available from macOS 27.0; no source found says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ExtensibleSSOSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ExtensibleSSOSubscriber.xpc/Contents/MacOS/ExtensibleSSOSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.2 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Extensible SSO and Platform SSO declarations would probably not be applied or updated. (inferred)

## Why it gets busy

- Probably when a management service adds, changes, or removes an Extensible SSO configuration. (inferred)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.ExtensibleSSO`

**Other:** `com.apple.application-identifier`, `com.apple.private.AppSSO.configuration`, `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.extensible-sso`: Configures an Extensible SSO app extension; the link to this process is inferred from its name and entitlements. ([source](https://developer.apple.com/documentation/devicemanagement/extensiblesso.md))
- `PlatformSSO (in com.apple.configuration.extensible-sso)`: Configures Platform SSO; the device installs only one configuration with this key and rejects others. ([source](https://developer.apple.com/documentation/devicemanagement/extensiblesso.md))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ExtensibleSSOSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about ExtensibleSSOSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ExtensibleSSOSubscriber%3A%20&process=ExtensibleSSOSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ExtensibleSSOSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/extensiblessosubscriber.md)
