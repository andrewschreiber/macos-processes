---
name: "com.apple.WebKit.WebContent"
summary: "Loads web pages and runs their code for Safari and apps using WebKit. Safari typically uses one per tab."
summary_basis: documented
path: "/System/Library/Frameworks/WebKit.framework/Versions/A/XPCServices/com.apple.WebKit.WebContent.xpc/Contents/MacOS/com.apple.WebKit.WebContent"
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

# com.apple.WebKit.WebContent

Loads web pages and runs their code for Safari and apps using WebKit. Safari typically uses one per tab.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Safari tabs, Apps that show web pages with WKWebView, Lockdown Mode web browsing limits |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.WebKit.WebContent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.WebKit.WebContent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.WebKit.WebContent%3A%20&process=com.apple.WebKit.WebContent) |

## What it does

WebKit keeps pages in helper processes so that a hung page does not freeze the app. This one is tightly sandboxed because it compiles code from the internet, and the app brokers its requests for the clipboard, microphone or camera.

**History.** WebKit2, which moved web content out of the app's process, was reported in Safari with Mac OS X Lion in 2011.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.WebKit.WebContent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/WebKit.framework/Versions/A/XPCServices/com.apple.WebKit.WebContent.xpc/Contents/MacOS/com.apple.WebKit.WebContent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Web pages probably do not load in Safari or other apps that use WebKit web views. ([inferred](https://docs.webkit.org/Deep%20Dive/Architecture/WebKit2.html))

## Why it gets busy

- A page runs heavy JavaScript. In one WebKit bug report, a news page used over 100% CPU until one ad script was blocked. ([reported](https://bugs.webkit.org/show_bug.cgi?id=277795))
- Many tabs were opened. In a 2021 test with Safari 15, 30 tabs added 3.8 GB of memory. ([reported](https://eclecticlight.co/2021/11/12/how-safaris-tab-groups-consume-memory/))
- A stuck process did not exit after all Safari windows were closed, as reported with Safari 27.0 on macOS 15.8 and since fixed in WebKit. ([reported](https://bugs.webkit.org/show_bug.cgi?id=325090))
- An app closed a web view while its page was hung or a script call was pending. One developer saw about 100% CPU and tens of gigabytes of memory. ([reported](https://github.com/nodelike/sikemux/pull/744))
- The GPU process can attribute graphics memory to this process, a WebKit commenter explained, so its figure can rise while the total stays the same. ([reported](https://bugs.webkit.org/show_bug.cgi?id=269302))

**Normal or not?** Several copies at once are normal. A copy that keeps using over 100% CPU after all Safari windows are closed matches a WebKit bug reported in September 2026 and since fixed.

## What you can do

- In Activity Monitor, find the busy Safari Web Content entry, named by page URL, then close that tab in Safari. **Risk:** Unsubmitted text on the page can be lost. ([inferred](https://eclecticlight.co/2021/11/12/how-safaris-tab-groups-consume-memory/))

## What it can reach

- **Entitlements:** 31, among them protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Network:** WebKit's network process handles all network access and the disk cache, so page traffic should appear under com.apple.WebKit.Networking.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.WebKitWebContentSandbox`

**Kernel and hardware:** `com.apple.developer.kernel.extended-virtual-addressing`

**Other:** `com.apple.QuartzCore.webkit-end-points`, `com.apple.QuartzCore.webkit-limited-types`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.coreaudio.allow-vorbis-decode`, `com.apple.developer.hardened-process`, `com.apple.developer.videotoolbox.client-sandboxed-decoder`, `com.apple.developer.web-browser-engine.restrict.notifyd`, `com.apple.developer.web-browser-engine.webcontent`, `com.apple.pac.shared_region_id`, `com.apple.private.darwin-notification.introspect`, `com.apple.private.disable-log-mach-ports`, `com.apple.private.gpu-restricted`, `com.apple.private.pac.exception`, `com.apple.private.security.enable-state-flags`, `com.apple.private.security.message-filter`, `com.apple.private.security.mutable-state-flags`, `com.apple.private.usd.enableusdgltf`, `com.apple.private.verified-jit`, `com.apple.private.verified-jit-mode`, `com.apple.private.webkit.use-xpc-endpoint`, `com.apple.runningboard.assertions.webkit`, `com.apple.security.cs.allow-jit`, `com.apple.security.cs.jit-write-allowlist`, `com.apple.security.cs.single-jit`, `com.apple.security.fatal-exceptions`, `com.apple.security.hardened-process.checked-allocations.no-tagged-receive`, `com.apple.security.hardened-process.containment.ipc`, `com.apple.security.hardened-process.containment.vm.cow-defeatured`, `com.apple.sqlite.defensive`

</details>

## Security history

- [CVE-2025-24201](https://support.apple.com/122283), fixed in macOS Sequoia 15.3.2: Maliciously crafted web content may be able to break out of Web Content sandbox. Apple names the component WebKit, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [REGRESSION(313673@main): Stuck or hung WebProcess can indefinitely block the WebProcess from exiting](https://bugs.webkit.org/show_bug.cgi?id=325090) (WebKit Bugzilla, 2026-09-23): Tracks the bug that kept a stuck process running after all windows closed, and its fix.
2. [Fix runaway macOS WebKit WebContent memory and CPU leaks on teardown](https://github.com/nodelike/sikemux/pull/744) (GitHub, 2026-12-28): For app developers: how closing a hung web view left the process running, with regression tests.
3. [Gizmodo: 100% CPU and page doesn't fully load](https://bugs.webkit.org/show_bug.cgi?id=277795) (WebKit Bugzilla, 2024-08-08): Shows how the load was traced to a single ad script.
4. [REGRESSION (STP - ToT): 2.3x memory use increase on Figma](https://bugs.webkit.org/show_bug.cgi?id=269302) (WebKit Bugzilla, 2024-02-13): Explains how graphics memory shifts between the GPU process and this one.
5. [Do not give JIT-related entitlement to com.apple.WebKit.WebContent.CaptivePortal](https://bugs.webkit.org/show_bug.cgi?id=309057) (WebKit Bugzilla, 2026-03-03): Covers the separate CaptivePortal variant, tied to Lockdown Mode, and its entitlements.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss com.apple.WebKit.WebContent

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.WebKit.WebContent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.WebKit.WebContent%3A%20&process=com.apple.WebKit.WebContent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.WebKit.WebContent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.webkit.webcontent.md)
