---
name: "pkd"
summary: "Keeps PlugInKit's registry of extensions that apps and macOS provide, such as share, Quick Look and Finder extensions."
summary_basis: documented
path: "/usr/libexec/pkd"
kind: agent
launchd_labels: ["com.apple.pluginkit.pkd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pkd

Keeps PlugInKit's registry of extensions that apps and macOS provide, such as share, Quick Look and Finder extensions.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/pkd)

## Why is pkd using so much CPU?

- Shortly after login, PlugInKit builds its registry, looking up extensions in batches. ([eclecticlight.co](https://eclecticlight.co/2025/04/16/how-pluginkit-enables-app-extensions/), reported)
- Adding an app with an extension makes PlugInKit rediscover all extensions of the same type. ([eclecticlight.co](https://eclecticlight.co/2025/04/16/how-pluginkit-enables-app-extensions/), reported)
- Sharing a file or photo from some apps. One user saw high CPU use after sharing from Viber or Telegram. ([discussions.apple.com](https://web.archive.org/web/20261116100004/https://discussions.apple.com/thread/251038868), reported, not rechecked)
- Possibly one installed app. One user said pkd seemed to slow down after they uninstalled Luminar. The cause was not confirmed. ([forums.macrumors.com](https://forums.macrumors.com/threads/extreme-slowing-down-of-macbook-pro-due-to-pkd-process.2230242/page-2), reported, not rechecked)

**Normal or not?** Extension discovery is expected shortly after login and when an app with an extension is added or removed.

## What you can do

- Run "pluginkit -m -v" in Terminal to list registered extensions in detail, and look for one from an app you recently added or deleted. **Risk:** None expected; the man page describes this as a query. ([keith.github.io](https://keith.github.io/xcode-man-pages/pluginkit.8.html), documented)
- Turn off a suspect extension in System Settings \> General \> Login Items & Extensions, which may show if it is the cause. **Risk:** The extension's feature is probably unavailable while it is off. ([eclecticlight.co](https://eclecticlight.co/2025/04/16/how-pluginkit-enables-app-extensions/), inferred)
- Remove a stale registration with "pluginkit -r" and the path of the extension. **Risk:** The extension is unregistered, but discovery can add it back if the file is still present. ([keith.github.io](https://keith.github.io/xcode-man-pages/pluginkit.8.html), documented)
- To see what pkd is doing, enable info or debug logging for the com.apple.PlugInKit subsystem and read its entries. **Risk:** More log data is written meanwhile. (documented)

## Is pkd a virus?

The genuine pkd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.pluginkit.pkd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/pkd`.

## Can I disable pkd?

- Probably app extensions: share, Finder and Quick Look extensions could fail because they could not be found or registered. (inferred)

**Supported way to turn it off.** No switch for pkd itself was found. Individual extensions can be turned off in System Settings \> General \> Login Items & Extensions.

## What does pkd do?

pkd is a launch agent that runs as the logged-in user. PlugInKit fills the registry apparently from the LaunchServices database, and the pluginkit command can query it and make limited changes for debugging and development.

**Starts.** On demand.

**Connected with.** Share menu extensions, Quick Look previews and thumbnails, Finder Sync extensions and Finder actions, Photos editing extensions, System Settings \> General \> Login Items & Extensions.

**History.** The man page says pkd was introduced in OS X 10.9. Its former -v option for more logging was replaced by the com.apple.PlugInKit logging subsystem.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.95 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 2.4 to 2.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`, `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 17, among them private user data (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.pluginkit.pkd`.

<details><summary>All 17 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`

**Other**

- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.app-translocation.create`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.security.daemon-container`
- `com.apple.private.xpc.domain-extension.proxy`
- `com.apple.private.xpc.persona-manager`
- `com.apple.runningboard.launch_extensions`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.statecapture`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.usermanagerd.persona.fetchbundle`
- `com.apple.usermanagerd.persona.observer`
- `platform-application`
- `seatbelt-profiles`

</details>

## Files

- `/var/folders/`: pkd keeps working files and folders in a locked directory deep inside this location. The source does not give the exact path. ([source](https://eclecticlight.co/2025/04/16/how-pluginkit-enables-app-extensions/))

## Management profile keys

- `AllowedExtensions (payload com.apple.NSExtension)`: Lists bundle identifiers of extensions allowed to run. ([source](https://developer.apple.com/documentation/devicemanagement/nsextensionmanagement.md))
- `DeniedExtensions (payload com.apple.NSExtension)`: Lists bundle identifiers of extensions not allowed to run. ([source](https://developer.apple.com/documentation/devicemanagement/nsextensionmanagement.md))
- `DeniedExtensionPoints (payload com.apple.NSExtension)`: Blocks whole extension types. AllPublicExtensionPoints blocks all public types, including Apple's, except system-critical ones. ([source](https://developer.apple.com/documentation/devicemanagement/nsextensionmanagement.md))

## launchd jobs

- `com.apple.pluginkit.pkd` (agent), session: Background, LoginWindow: `/System/Library/LaunchAgents/com.apple.pluginkit.pkd.plist`

## Security history

- [CVE-2022-32838](https://support.apple.com/en-us/102891), fixed in macOS Monterey 12.5: An app may be able to read arbitrary files. Apple names the component PluginKit, not this process.
- [CVE-2019-8715](https://support.apple.com/103110), fixed in Security Update 2019-001 (macOS Mojave 10.14.6) and Security Update 2019-006 (macOS High Sierra 10.13.6): An application may be able to execute arbitrary code with system privileges. Apple names the component PluginKit, not this process.
- [CVE-2019-8708](https://support.apple.com/103110), fixed in Security Update 2019-001 (macOS Mojave 10.14.6) and Security Update 2019-006 (macOS High Sierra 10.13.6): A local user may be able to check for the existence of arbitrary files. Apple names the component PluginKit, not this process.

## Discussion elsewhere

1. [How PlugInKit enables app extensions](https://eclecticlight.co/2025/04/16/how-pluginkit-enables-app-extensions/) (The Eclectic Light Company, 2025-04-16): Explains startup and continuous discovery from logs, and how LaunchServices damage affects extensions.
2. [\[mac\] Remove com.apple.pluginkit.pkd access from content process](https://bugzilla.mozilla.org/show_bug.cgi?id=1385332) (Mozilla Bugzilla, 2017): Shows why Firefox blocked its sandboxed content process from the pkd Mach service.
3. [Extreme slowing down of MacBook Pro due to pkd process](https://forums.macrumors.com/threads/extreme-slowing-down-of-macbook-pro-due-to-pkd-process.2230242/) (MacRumors Forums): Several users compare pkd slowdowns, suspected apps and workarounds. The cause is not confirmed.

## What is missing

Result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about pkd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pkd%3A%20&process=pkd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pkd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
