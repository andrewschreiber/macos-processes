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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apps that use App Sandbox, App containers in ~/Library/Containers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ContainerMigrationService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContainerMigrationService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContainerMigrationService%3A%20&process=ContainerMigrationService) |

## What it does

launchd defines a per-user agent and a root daemon for it, which link Apple's AppContainer and AppSandbox frameworks and can look up containers through MobileContainerManager. Apple documents that macOS can move an app's older files at its first launch with the App Sandbox entitlement, but does not name this process, so the link is an inference.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ContainerMigrationService"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ContainerMigrationService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the move of an app's older documents and support files, so the app might not find its earlier data. (inferred)

## Why it gets busy

- Probably the first launch of an app that has just adopted App Sandbox and has existing files to move. ([inferred](https://developer.apple.com/documentation/security/migrating-your-app-s-files-to-its-app-sandbox-container.md))

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.ContainerMigrationService`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.MobileContainerManager.proxy`, `com.apple.private.responsibility.set-to-other`, `com.apple.private.responsibility.set-to-self`

</details>

## Files

- `~/Library/Containers/<bundle ID>`: The app's container, where macOS puts migrated files. Apple documents the folder but not this process. ([source](https://developer.apple.com/documentation/security/migrating-your-app-s-files-to-its-app-sandbox-container.md))

## launchd jobs

- `com.apple.ContainerMigrationService` (daemon): `/System/Library/LaunchDaemons/com.apple.ContainerMigrationService.plist`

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

## Discuss ContainerMigrationService

Seen it use too much CPU, or know what is missing here? [Open an issue about ContainerMigrationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContainerMigrationService%3A%20&process=ContainerMigrationService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContainerMigrationService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/containermigrationservice.md)
