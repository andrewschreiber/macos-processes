---
name: "NFStorageServer"
summary: "Probably a small helper that stores data for Apple's private NFC and Secure Element software. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/NearFieldPrivateServices.framework/Versions/A/XPCServices/NFStorageServer.xpc/Contents/MacOS/NFStorageServer"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NFStorageServer

Probably a small helper that stores data for Apple's private NFC and Secure Element software. Apple does not document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about NFStorageServer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NFStorageServer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NFStorageServer%3A%20&process=NFStorageServer) |

## What it does

An XPC service in the private NearFieldPrivateServices framework, it has no launchd job and is started on request by another process, though which one, and what it stores, is not known. Its signing identifier contains "stockholm", which The Apple Wiki gives as Apple's internal name for the Secure Element chip used for NFC and Apple Pay, and nothing found links it to NFS, the network file system.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.stockholm.services.NFStorageServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/NearFieldPrivateServices.framework/Versions/A/XPCServices/NFStorageServer.xpc/Contents/MacOS/NFStorageServer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss NFStorageServer

Seen it use too much CPU, or know what is missing here? [Open an issue about NFStorageServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NFStorageServer%3A%20&process=NFStorageServer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NFStorageServer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nfstorageserver.md)
