---
name: "com.apple.hiservices-xpcservice"
summary: "Helper of Apple's HIServices framework that handles small app requests, such as reading preferences, revealing files in Finder and Caps Lock state."
summary_basis: reported
path: "/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/HIServices.framework/Versions/A/XPCServices/com.apple.hiservices-xpcservice.xpc/Contents/MacOS/com.apple.hiservices-xpcservice"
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

# com.apple.hiservices-xpcservice

Helper of Apple's HIServices framework that handles small app requests, such as reading preferences, revealing files in Finder and Caps Lock state.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user, root, \_softwareupdate |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Caps Lock key, Accessibility Zoom, Reveal in Finder |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.hiservices-xpcservice](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.hiservices-xpcservice%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.hiservices-xpcservice%3A%20&process=com.apple.hiservices-xpcservice) |

## What it does

This XPC service sits inside the ApplicationServices framework and runs the method named in each request, according to a 2026 analysis of macOS 26.4. Listed operations also include sending Apple events to system processes and setting the network location.

**History.** In December 2020 a WebKit bug asked for web content processes to reach this service while accessibility Zoom is on. In January 2021 WebKit blocked its web content process from looking up the service, because no use of it was being reported any longer.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.hiservices-xpcservice"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/HIServices.framework/Versions/A/XPCServices/com.apple.hiservices-xpcservice.xpc/Contents/MacOS/com.apple.hiservices-xpcservice`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB in 3 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 4.1 to 4.2 MB in up to 2 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

**Normal or not?** Users often see it marked Not Responding in Activity Monitor, some after sleep. An Apple engineer said a real hang needs investigation by Apple, and that its open time zone and ICU data files do not show where it hung.

## What you can do

- If it shows Not Responding, create a spindump of it in Activity Monitor to get a rough idea of where it is stuck. **Risk:** Does not end the hang; the report can reveal running apps and processes. ([reported](https://developer.apple.com/forums/thread/113858))
- Note the time of the hang, trigger a sysdiagnose, and attach it to a bug report to Apple, as an Apple engineer recommended in the developer forums. **Risk:** Does not fix the hang; the file is large and can contain private data, such as file names and network details. ([reported](https://developer.apple.com/forums/thread/113858))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 5, among them private user data (1), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.hid.manager.user-access-device`, `com.apple.private.hid.client.event-monitor`

**Other:** `com.apple.private.dmd.policy`, `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Back to XPC: Mapping Tahoe's Service Surface](https://mykalseceng.github.io/posts/back-to-xpc-mapping-tahoe/) (mykalseceng.github.io, 2026-05-11): Shows request handling, operations and entitlements on macOS 26.4.
2. [\[macOS\] Create sandbox extension to HI service when UniversalAccess zoom is enabled](https://bugs.webkit.org/show_bug.cgi?id=219592) (WebKit Bugzilla, 2020-12-07): Names the exact accessibility Zoom call that needed this service.
3. [\[macOS\] Deny mach-lookup to the service 'com.apple.hiservices-xpcservice' in the WebContent process](https://bugs.webkit.org/show_bug.cgi?id=220321) (WebKit Bugzilla, 2021-01-05): Records the change that cut off web content processes from this service.
4. [com.apple.hiservices-xpcservice (Not Responding)](https://developer.apple.com/forums/thread/113858) (Apple Developer Forums): Long thread about the hang, with an Apple engineer's advice on diagnosing and reporting it.
5. [M3 Air: Hiservices-xpcservice not responding after sleep](https://web.archive.org/web/20261116095204/https://discussions.apple.com/thread/256226674) (Apple Community, archived copy): A user report that ties the hang to sleep on an Apple silicon laptop.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss com.apple.hiservices-xpcservice

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.hiservices-xpcservice](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.hiservices-xpcservice%3A%20&process=com.apple.hiservices-xpcservice) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.hiservices-xpcservice%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.hiservices-xpcservice.md)
