---
name: "socketfilterfw"
summary: "Runs the macOS Application Firewall, which allows or blocks incoming connections per app, and doubles as its command line tool."
summary_basis: documented
path: "/usr/libexec/ApplicationFirewall/socketfilterfw"
kind: daemon
launchd_labels: ["com.apple.alf"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# socketfilterfw

Runs the macOS Application Firewall, which allows or blocks incoming connections per app, and doubles as its command line tool.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Firewall in System Settings \> Network, Block all incoming connections, Stealth mode, Automatically allow built-in or downloaded signed software, Per-app incoming connection rules |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about socketfilterfw](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22socketfilterfw%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=socketfilterfw%3A%20&process=socketfilterfw) |

## What it does

The launchd job com.apple.alf runs it as root and keeps it alive. Since macOS 15, Apple directs apps and workflows that change firewall settings to this tool, whose options also cover block all, stealth mode, automatic trust for signed software, and single-app rules.

**History.** macOS 15 moved firewall settings out of com.apple.alf.plist, increased default logging for socketfilterfw, and deprecated the EnableLogging and LoggingOption profile keys.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ALF.ApplicationFirewall"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ApplicationFirewall/socketfilterfw`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Per-app rules, block all incoming connections and stealth mode would probably not be enforced. (inferred)
- Scripts and management tools that use this command to read or change the firewall would probably fail if it is missing. (inferred)

**Supported way to turn it off.** System Settings \> Network \> Firewall, or: sudo /usr/libexec/ApplicationFirewall/socketfilterfw --setglobalstate off. Turning it off removes per-app control of incoming connections.

## Why it gets busy

- Launch of a very large app in the firewall list. In 2016, users reported minutes of heavy disk and CPU use when Xcode opened, which one commenter put down to the app's signature check. ([reported](https://mjtsai.com/blog/2016/07/01/xcode-clobbered-by-socketfilterfw-at-launch/))

## What you can do

- If it gets busy each time one large app opens, remove that app in Network \> Firewall \> Options. Two users reported in 2016 that this helped with Xcode, but setting the app to block did not. **Risk:** The app loses its own rule, so the signed software settings decide whether it can accept incoming connections. ([reported](https://mjtsai.com/blog/2016/07/01/xcode-clobbered-by-socketfilterfw-at-launch/))
- If the firewall blocks an app and System Settings cannot edit its rule, run: sudo /usr/libexec/ApplicationFirewall/socketfilterfw --add /Applications/Name.app. One user reported that this worked for Firefox on early macOS 15. **Risk:** It can let the app accept incoming connections, so use it only for an app you trust. ([reported](https://bugzilla.mozilla.org/show_bug.cgi?id=1919173))
- If DNS, video calls, AirPlay or VPN apps fail on macOS 15.0 or 15.1 with both the firewall and a content filter extension on, update to macOS 15.3 or later. Apple lists fixes in 15.2 and 15.3. **Risk:** This is a system update. Check that your filter or VPN app supports the new version first. ([documented](https://support.apple.com/en-us/121011))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 8, among them private user data (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.ALF.ApplicationFirewall.message`, `com.apple.alf`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `com.apple.developer.networking.networkextension`, `com.apple.private.networkextension.configuration`, `com.apple.private.networkextension.provider-privileged`

**Other:** `com.apple.private.alf`, `com.apple.private.appfirewallclient`, `com.apple.private.managedclient.firewall`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Files

- `/Library/Preferences/com.apple.alf.plist`: Held the firewall settings before macOS 15. Apple says they are no longer in a property list, so editing this file is not a supported way to change them. ([source](https://developer.apple.com/documentation/macos-release-notes/macos-15-release-notes.md))

## Management profile keys

- `com.apple.security.firewall: EnableFirewall`: If true, enables the firewall. The payload must be in a system-scoped profile. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.firewall.yaml))
- `com.apple.security.firewall: BlockAllIncoming`: If true, blocks all incoming connections. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.firewall.yaml))
- `com.apple.security.firewall: Applications`: Lists apps by BundleID, with Allowed setting whether each app's connections are allowed. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.security.firewall.yaml))

## launchd jobs

- `com.apple.alf` (daemon): `/System/Library/LaunchDaemons/com.apple.alf.agent.plist`

## Security history

- [CVE-2025-43281](https://support.apple.com/en-us/124149), fixed in macOS Sequoia 15.6: A local attacker may be able to elevate their privileges. Apple names the component Application Firewall, not this process.

- MITRE ATT&CK [T1686](https://attack.mitre.org/techniques/T1686) (abused): Detection of PF firewall rule modifications via pfctl, socketfilterfw, or defaults write to com.apple.alf.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Where are 'socketfilterfw' changes being stored in macOS 15?](https://developer.apple.com/forums/thread/760135) (Apple Developer Forums, 2024-07): An Apple engineer explains why the settings location is not published and cannot be watched.
2. [What's new for enterprise in macOS Sequoia](https://support.apple.com/en-us/121011) (Apple Support): Apple's enterprise notes for macOS 15, with firewall changes in 15.0 and fixes in 15.2 and 15.3.
3. [macOS Firewall Regressions in Sequoia](https://mjtsai.com/blog/2024/09/18/macos-firewall-regressions-in-sequoia/) (Michael Tsai, 2024-09-18): Many reports of uneditable rules and blocked DNS on early macOS 15.
4. [Firefox blocked by macOS firewall after upgrading to macOS 15 Sequoia with firewall enabled](https://bugzilla.mozilla.org/show_bug.cgi?id=1919173) (Mozilla Bugzilla): Follows one blocked app from first report to workarounds and macOS 15.0.1.
5. [Xcode Clobbered by socketfilterfw at Launch](https://mjtsai.com/blog/2016/07/01/xcode-clobbered-by-socketfilterfw-at-launch/) (Michael Tsai, 2016-07-01): An old account of the slow Xcode launch, what users tried, and a likely cause.

## Not known yet

- How to tell normal work from a problem
- What it connects to

## Discuss socketfilterfw

Seen it use too much CPU, or know what is missing here? [Open an issue about socketfilterfw](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=socketfilterfw%3A%20&process=socketfilterfw) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22socketfilterfw%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/socketfilterfw.md)
