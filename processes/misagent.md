---
name: "misagent"
summary: "Probably installs, lists and removes provisioning profiles, the signed files that authorize developer-signed apps and their restricted entitlements."
summary_basis: inferred
path: "/usr/libexec/misagent"
kind: daemon
launchd_labels: ["com.apple.misagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# misagent

Probably installs, lists and removes provisioning profiles, the signed files that authorize developer-signed apps and their restricted entitlements.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Provisioning profiles, Developer-signed apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about misagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22misagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=misagent%3A%20&process=misagent) |

## What it does

This root launchd daemon offers the Mach service com.apple.misagent and holds private entitlements to write profiles (com.apple.private.mis.profiles.write) and for MobileIdentityService storage. No source found describes the macOS copy, so its role is inferred from these entitlements and the iOS service of the same name, which open source tools use to manage profiles.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.misagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/misagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Installing or removing provisioning profiles Mac-wide would probably fail; the effect on apps with their own embedded profile is not known. (inferred)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.misagent`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileIdentityService`

**Credentials and keys:** `com.apple.keystore.keybag.load`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.mis.profiles.write`

</details>

## launchd jobs

- `com.apple.misagent` (daemon): `/System/Library/LaunchDaemons/com.apple.misagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [misagent.h File Reference](https://libimobiledevice.org/docs/libimobiledevice/latest/misagent_8h.html) (libimobiledevice.org): Lists the operations the iOS service accepts, but does not cover the macOS daemon.
2. [pymobiledevice3/services/misagent.py](https://github.com/doronz88/pymobiledevice3/blob/master/pymobiledevice3/services/misagent.py) (github.com): Client code for the iOS service, with its service names and install, remove and list calls.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss misagent

Seen it use too much CPU, or know what is missing here? [Open an issue about misagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=misagent%3A%20&process=misagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22misagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/misagent.md)
