---
name: "ContainerMigrationService"
summary: "Probably moves an app's existing files into its App Sandbox container. Apple does not publicly describe this process."
summary_basis: inferred
path: "/usr/libexec/ContainerMigrationService"
kind: daemon
launchd_labels: ["com.apple.ContainerMigrationService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ContainerMigrationService

Probably moves an app's existing files into its App Sandbox container. Apple does not publicly describe this process.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/containermigrationservice)

## Why it gets busy

- Probably the first launch of an app that has just adopted App Sandbox and has existing files to move. ([developer.apple.com](https://developer.apple.com/documentation/security/migrating-your-app-s-files-to-its-app-sandbox-container.md), inferred)

## Is ContainerMigrationService a virus?

The genuine ContainerMigrationService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ContainerMigrationService"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ContainerMigrationService`.

## Can I disable ContainerMigrationService?

- Probably the move of an app's older documents and support files, so the app might not find its earlier data. (inferred)

## What does ContainerMigrationService do?

launchd defines a per-user agent and a root daemon for it, which link Apple's AppContainer and AppSandbox frameworks and can look up containers through MobileContainerManager. Apple documents that macOS can move an app's older files at its first launch with the App Sandbox entitlement, but does not name this process, so the link is an inference.

**Starts.** On demand.

**Connected with.** Apps that use App Sandbox, App containers in ~/Library/Containers.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.ContainerMigrationService`.

<details><summary>All 4 entitlements</summary>

**Other**

- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.proxy`
- `com.apple.private.responsibility.set-to-other`
- `com.apple.private.responsibility.set-to-self`

</details>

## Files

- `~/Library/Containers/<bundle ID>`: The app's container, where macOS puts migrated files. Apple documents the folder but not this process. ([source](https://developer.apple.com/documentation/security/migrating-your-app-s-files-to-its-app-sandbox-container.md))

## launchd jobs

- `com.apple.ContainerMigrationService` (daemon): `/System/Library/LaunchDaemons/com.apple.ContainerMigrationService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ContainerMigrationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContainerMigrationService%3A%20&process=ContainerMigrationService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContainerMigrationService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
