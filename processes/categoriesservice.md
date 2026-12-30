---
name: "CategoriesService"
summary: "Probably looks up an app's category through Apple's media services for other parts of macOS."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/Categories.framework/Versions/A/XPCServices/CategoriesService.xpc/Contents/MacOS/CategoriesService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CategoriesService

Probably looks up an app's category through Apple's media services for other parts of macOS.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CategoriesService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CategoriesService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CategoriesService%3A%20&process=CategoriesService) |

## What it does

This XPC service in Apple's private Categories framework (signing identifier com.apple.ctcategories.service) is entitled to use private media services and map the Launch Services database, which records installed apps. It has no known launchd job, so another process probably starts it on request, and no Apple document found describes its purpose.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ctcategories.service"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/Categories.framework/Versions/A/XPCServices/CategoriesService.xpc/Contents/MacOS/CategoriesService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 6, among them protected system storage (1), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** It has the network client entitlement and links AppleMediaServices, so it probably contacts Apple's media or App Store servers. No source found names the hosts.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canmaplsdatabase`, `fairplay-client`

</details>

## Files

- `~/Library/Caches/com.apple.ctcategories.service`: Cache folder named after the signing identifier, as reported by users. ([source](https://web.archive.org/web/20261120160040/https://discussions.apple.com/thread/256127396))
- `~/Library/HTTPStorages/com.apple.ctcategories.service`: HTTP storage under the same identifier; a forum reply listing the process's open files includes cache and HTTP storage paths. ([source](https://web.archive.org/web/20261116230301/https://discussions.apple.com/thread/255643010))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [weird file on mac](https://web.archive.org/web/20261116230301/https://discussions.apple.com/thread/255643010) (Apple Community, archived copy): A reply calls it a normal Apple process and lists its open files.
2. [Is it safe to delete 'com.apple.ctcategories.service' in ~/Library/Caches for storage optimization?](https://web.archive.org/web/20261120160040/https://discussions.apple.com/thread/256127396) (Apple Community, archived copy): On the service's cache folder, a reply says the process that made a cache will typically recreate it.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss CategoriesService

Seen it use too much CPU, or know what is missing here? [Open an issue about CategoriesService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CategoriesService%3A%20&process=CategoriesService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CategoriesService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/categoriesservice.md)
