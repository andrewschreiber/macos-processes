---
name: "ThemeWidgetControlViewService"
summary: "AppKit helper that appears to draw system window controls, including the green button's tiling menu and the window-sharing indicator's button."
summary_basis: reported
path: "/System/Library/Frameworks/AppKit.framework/Versions/C/XPCServices/ThemeWidgetControlViewService.xpc/Contents/MacOS/ThemeWidgetControlViewService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ThemeWidgetControlViewService

AppKit helper that appears to draw system window controls, including the green button's tiling menu and the window-sharing indicator's button.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Green window button menu, Window tiling, Window-sharing indicator |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about ThemeWidgetControlViewService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ThemeWidgetControlViewService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ThemeWidgetControlViewService%3A%20&process=ThemeWidgetControlViewService) |

## What it does

One developer's analysis says AppKit sends the tiling menu items to an XPC service, which draws them and returns the choice. Another developer found that it hosts the only button in the indicator macOS adds to an app during a ScreenCaptureKit window-sharing session, which fits its private ScreenCaptureKit and window mirroring entitlements.

**History.** A June 2024 mailing list post shows it in Activity Monitor, and an earlier crash report in that thread came from macOS 14.5, before macOS Sequoia added the tiling menu.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appkit.xpc.ThemeWidgetControlViewService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AppKit.framework/Versions/C/XPCServices/ThemeWidgetControlViewService.xpc/Contents/MacOS/ThemeWidgetControlViewService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The green button's tiling menu probably does not appear. ([inferred](https://innei.in/posts/tinkering/macos-zoom-button-hover-menu))
- The sharing indicator's button probably does not appear or respond. ([inferred](https://github.com/trycua/cua/issues/3909))

## Why it gets busy

**Normal or not?** Activity Monitor can add an app's name, as in ThemeWidgetControlViewService (Gnucash). One developer saw several of its views live on one desktop.

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, screen recording.
- **Entitlements:** 10, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.backboardd.detachTouches`, `com.apple.private.disable.screencapturekit.alert`, `com.apple.private.screencapturekit`, `com.apple.private.screencapturekit.sharingsessionsystemui`, `com.apple.private.windowmirroring`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.selectivesharing.session_system`, `com.apple.selectivesharing.system`, `com.apple.telephonyutilities.callservicesd`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Bug\]: macOS \`list\_windows\` reports the system window-sharing indicator as an ordinary application window](https://github.com/trycua/cua/issues/3909) (GitHub, 2026-09-16): Shows the sharing indicator in window lists and how it was traced to this service.
2. [fix(cua-driver): mark overlay and input-dead rows in list\_windows](https://github.com/trycua/cua/pull/3910) (GitHub, 2026-09-16): Test on macOS 26.1 that tells the sharing indicator from the service's other views.
3. [复刻 macOS 红绿灯悬停菜单](https://innei.in/posts/tinkering/macos-zoom-button-hover-menu) (innei.in): In Chinese. Explains how the green button menu passes between app and XPC service.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ThemeWidgetControlViewService

Seen it use too much CPU, or know what is missing here? [Open an issue about ThemeWidgetControlViewService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ThemeWidgetControlViewService%3A%20&process=ThemeWidgetControlViewService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ThemeWidgetControlViewService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/themewidgetcontrolviewservice.md)
