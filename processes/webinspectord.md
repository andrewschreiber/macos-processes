---
name: "webinspectord"
summary: "Relays commands between Web Inspector and remotely inspectable web views and JavaScript contexts, such as those inside apps."
summary_basis: documented
path: "/System/Cryptexes/App/usr/libexec/webinspectord"
kind: agent
launchd_labels: ["com.apple.webinspectord"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# webinspectord

Relays commands between Web Inspector and remotely inspectable web views and JavaScript contexts, such as those inside apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Safari Develop menu, Web Inspector, Inspectable web views in apps (WKWebView), Inspectable JavaScript contexts in apps (JSContext) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about webinspectord](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22webinspectord%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=webinspectord%3A%20&process=webinspectord) |

## What it does

This launchd agent runs as the logged-in user and offers the Mach services com.apple.webinspector and com.apple.webinspector.debugger, the first of which apps hosting a JSContext or WebView need to access, according to a 2014 WebKit bug. Apple's man page says not to invoke it directly.

**History.** A March 2014 WebKit bug already names it. Apps linked against the macOS 13.3 SDK or later must opt in to make web views and JavaScript contexts inspectable.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.webinspectord"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Cryptexes/App/usr/libexec/webinspectord`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably remote inspection of apps' web views and JavaScript contexts from Safari's Develop menu. (inferred)

**Supported way to turn it off.** Safari \> Settings \> Advanced \> Show features for web developers shows or hides the Develop menu. No source found says that turning it off stops webinspectord.

## Why it gets busy

- Probably an active Web Inspector session on a remote target. (inferred)

## What you can do

- If your own app's web view or JSContext is missing from Safari's Develop menu, set its isInspectable property to true (default: false). **Risk:** In a release build, other people can inspect that content too. ([documented](https://developer.apple.com/documentation/safari-developer-tools/enabling-inspecting-content-in-your-apps.md))
- If an iPhone or iPad is missing from the Develop menu, turn on Settings \> Apps \> Safari \> Advanced \> Web Inspector on it, connect it by cable, and trust the Mac if asked. **Risk:** The connected Mac can inspect the device's web content. ([documented](https://developer.apple.com/documentation/safari-developer-tools/inspecting-ios.md))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.webinspector`, `com.apple.webinspector.debugger`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.webinspector.webinspectord`

</details>

## launchd jobs

- `com.apple.webinspectord` (agent): `/System/Library/LaunchAgents/com.apple.webinspectord.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[macOS\] Deny mach lookup of 'com.apple.webinspector' in the WebContent process](https://bugs.webkit.org/show_bug.cgi?id=219386) (WebKit Bugzilla, 2020-11-30): WebKit removed WebContent's direct access to the daemon's Mach service on macOS.
2. [\[OS X\] Web Inspector: Allow Apps using JavaScriptCore to access "com.apple.webinspector" mach port](https://bugs.webkit.org/show_bug.cgi?id=129852) (WebKit Bugzilla, 2014-03-06): Why sandboxed apps that use JavaScriptCore need access to the daemon's Mach service.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss webinspectord

Seen it use too much CPU, or know what is missing here? [Open an issue about webinspectord](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=webinspectord%3A%20&process=webinspectord) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22webinspectord%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/webinspectord.md)
