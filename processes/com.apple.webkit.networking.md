---
name: "com.apple.WebKit.Networking"
summary: "Loads web content for Safari and other WebKit apps, and manages WebKit's disk cache and website storage."
summary_basis: documented
path: "/System/Library/Frameworks/WebKit.framework/Versions/A/XPCServices/com.apple.WebKit.Networking.xpc/Contents/MacOS/com.apple.WebKit.Networking"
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

# com.apple.WebKit.Networking

Loads web content for Safari and other WebKit apps, and manages WebKit's disk cache and website storage.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Safari, Apps that show web content with WebKit |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.WebKit.Networking](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.WebKit.Networking%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.WebKit.Networking%3A%20&process=com.apple.WebKit.Networking) |

## What it does

Several WebContent processes, which run the pages, can share one network process, which also manages Web Storage and IndexedDB. It is an XPC service inside WebKit.framework, so its name does not show which app it is working for.

**History.** WebKit added support for running it as an XPC service in January 2013, and moved its ownership from the web process pool to the website data store in September 2020.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.WebKit.Networking"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/WebKit.framework/Versions/A/XPCServices/com.apple.WebKit.Networking.xpc/Contents/MacOS/com.apple.WebKit.Networking`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Web pages in Safari and other WebKit apps probably cannot load, because it handles all of WebKit's network access. ([inferred](https://docs.webkit.org/Deep%20Dive/Architecture/WebKit2.html))
- Loads waiting on the process are expected to fail if it crashes. ([reported](https://bugs.webkit.org/show_bug.cgi?id=105592))
- WebKit tries to relaunch the process after a crash, even one at startup. ([reported](https://bugs.webkit.org/show_bug.cgi?id=187065))

## Why it gets busy

- Web pages are probably loading, or WebKit may be using its cache and storage. ([inferred](https://docs.webkit.org/Deep%20Dive/Architecture/WebKit2.html))
- In Safari 14, an unwritable ServiceWorkers cache folder caused nearly 100% CPU use and a repeating database error in the log, a bug WebKit fixed in January 2021. ([reported](https://bugs.webkit.org/show_bug.cgi?id=220220))

## What you can do

- If CPU use stays high, look in Console for a repeating error from this process, such as "Failed to open Service Worker registration database", which pointed to an unwritable folder in a 2021 bug. **Risk:** Changes nothing. The known bug was fixed in 2021, so a similar error today may have another cause. ([reported](https://bugs.webkit.org/show_bug.cgi?id=220220))
- One user stopped a high CPU loop by force quitting this process in Activity Monitor. **Risk:** Page loads and downloads in progress can fail. The cause remains, so the loop can return. ([reported](https://web.archive.org/web/20261116195101/https://discussions.apple.com/thread/252120255), not rechecked)

## What it can reach

- **Entitlements:** 26, among them private user data (1), protected system storage (1), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** It connects to the servers that pages and web views request, so destinations depend on the app and sites in use. An Apple engineer said in 2018 that no public API links it to the responsible app.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.rootless.storage.WebKitNetworkingSandbox`

**Network and iCloud:** `com.apple.private.device-configuration.effective-configuration-ids.read`, `com.apple.private.network.socket-delegate`

**Other:** `com.apple.developer.hardened-process`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.ciphermld.allow`, `com.apple.private.get-system-corpse`, `com.apple.private.launchservices.allowedtochangethesekeysinotherapplications`, `com.apple.private.launchservices.allowedtolaunchasproxy`, `com.apple.private.messages.enhanced-link-security`, `com.apple.private.pac.exception`, `com.apple.private.security.enable-state-flags`, `com.apple.private.security.message-filter`, `com.apple.private.security.mutable-state-flags`, `com.apple.private.webkit.adattributiond`, `com.apple.private.webkit.use-xpc-endpoint`, `com.apple.private.webkit.webpush`, `com.apple.runningboard.assertions.webkit`, `com.apple.security.cs.jit-write-allowlist`, `com.apple.security.fatal-exceptions`, `com.apple.security.hardened-process.checked-allocations.no-tagged-receive`, `com.apple.security.hardened-process.containment.ipc`, `com.apple.sqlite.defensive`, `com.apple.symptom_analytics.configure`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [REGRESSION (Safari 26.5.2): Random page crashes due to invalid IPC message WebResourceLoader\_WillSendRequestReply](https://bugs.webkit.org/show_bug.cgi?id=318878) (WebKit Bugzilla, 2026-07-08): Explains Safari 26.5.2 page crashes where the network process rejected a message and had the page's process terminated.
2. [How to find the pid of the UI process associated with the networking process? (ex Safari and WebKit.WebContent.xpc)](https://developer.apple.com/forums/thread/95612) (Apple Developer Forums, 2018): An Apple engineer explains why tools cannot easily link this process to its app.
3. [\[macOS\] Stop leaking a boost on GPU and Network processes](https://bugs.webkit.org/show_bug.cgi?id=245796) (WebKit Bugzilla, 2022-09-28): Shows why the process once held high CPU and I/O priority on macOS, and how WebKit changed that.
4. [Safari Networking high % CPU when Caches/WebKit/ServiceWorkers folder not writable](https://bugs.webkit.org/show_bug.cgi?id=220220) (WebKit Bugzilla, 2021-01-01): Traces one high CPU case to a locked folder, with log messages and a WebKit fix.
5. [WebKit2 architecture](https://docs.webkit.org/Deep%20Dive/Architecture/WebKit2.html) (WebKit Documentation): The WebKit project's own description of its process architecture.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss com.apple.WebKit.Networking

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.WebKit.Networking](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.WebKit.Networking%3A%20&process=com.apple.WebKit.Networking) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.WebKit.Networking%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.webkit.networking.md)
