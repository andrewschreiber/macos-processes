---
name: "screensharingd"
summary: "Serves Screen Sharing and Remote Management, listening for VNC connections so another computer can view and control this Mac."
summary_basis: documented
path: "/System/Library/CoreServices/RemoteManagement/screensharingd.bundle/Contents/MacOS/screensharingd"
kind: daemon
launchd_labels: ["com.apple.screensharing"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# screensharingd

Serves Screen Sharing and Remote Management, listening for VNC connections so another computer can view and control this Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Screen Sharing, Remote Management, Apple Remote Desktop, VNC viewers, High Performance screen sharing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26) |
| Discuss | [GitHub issues about screensharingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22screensharingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=screensharingd%3A%20&process=screensharingd) |

## What it does

launchd runs it as root under the job com.apple.screensharing, and its man page says not to run it directly. Security researchers describe sign-in by Mac account or the older separate VNC password, and SSFileCopySender and SSFileCopyReceiver handle file transfers.

**History.** SANS says Apple added screen sharing, built on VNC, in Mac OS X 10.5. In August 2026 Apple fixed CVE-2026-65400, a sign-in bypass later reported as exploited in attacks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.screensharing.daemon"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/screensharingd.bundle/Contents/MacOS/screensharingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Other computers cannot connect with Screen Sharing. ([documented](https://support.apple.com/guide/mac-help/turn-screen-sharing-on-or-off-mh11848/mac))
- VNC clients cannot connect. ([documented](https://unix.com/man-page/mojave/8/screensharingd/))
- Apple Remote Desktop probably cannot view or control this Mac either. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Screen Sharing. Remote Management, in the same pane, also uses this service and cannot be on at the same time.

## Why it gets busy

- A High Performance session is running. Apple recommends 75 Mbps for a single 4K display. ([documented](https://support.apple.com/guide/remote-desktop/use-high-performance-screen-sharing-apdf8e09f5a9/mac))
- Memory use grows to several gigabytes, as users reported on macOS Monterey and after the Ventura 13.4 update. No confirmed cause was found. ([reported](https://web.archive.org/web/20261116204416/https://discussions.apple.com/thread/253903775), not rechecked)

**Normal or not?** Expect activity while someone views or controls this Mac. Huntress says a session for root, which is disabled by default, is a strong warning sign. It also saw exploited sessions log the authentication type SRP, and legitimate ones RSA-SRP.

## What you can do

- Install macOS 26.6.1, 15.7.9, 14.8.9 or later. Earlier builds have a sign-in bypass with public exploit code. **Risk:** If you cannot update right away, Huntress says to disable Screen Sharing. Changing the VNC password or removing allowed accounts does not stop this flaw. ([reported](https://www.huntress.com/blog/macos-screen-sharing-rce-patched))
- If remote connections hang, run: sudo pkill screensharingd. Edovia says it restarts automatically. **Risk:** Likely drops active sessions. If remote, have another way in, such as SSH. ([reported](https://help.edovia.com/en/screens-5/troubleshooting/troubleshooting-screen-sharing-advanced))
- If you do not use remote access, turn off Screen Sharing and Remote Management in System Settings \> General \> Sharing. One user with high memory use said turning off Remote Management seemed to stop the process from launching. **Risk:** No remote viewing or control. Without a display, you can lose your only way in. ([reported](https://web.archive.org/web/20261118110840/https://discussions.apple.com/thread/253702754), not rechecked)

## What it can reach

- **Entitlements:** 18, among them private user data (1), security controls (1), kernel and hardware (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.screensharing.server`.
- **Listening sockets:** `Listener`.
- **Network:** Accepts connections on TCP port 5900 by default; High Performance sessions also use UDP 5900, 5901 and 5902. Attacks in 2026 hit Macs with port 5900 open to the internet. SANS advises reaching it only through a VPN.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.access.read`

**Security controls:** `com.apple.private.endpoint-security.submit.screensharing`

**Kernel and hardware:** `com.apple.private.hid.client.admin`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-filter`, `com.apple.private.hid.client.event-monitor`, `com.apple.private.iokit.assertonlidclose`

**Other:** `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.private.logind.spi`, `com.apple.private.opendirectory.GetAuthenticationData`, `com.apple.private.screensharing.xpcaccepted`, `com.apple.private.sessionagent.spi`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.user-preference.read`, `com.apple.security.exception.user-preference.read-write`, `com.apple.security.temporary-exception.sbpl`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.screensharing.plist`: The launchd job file, which defines the service's network sockets and is protected by SIP. ([source](https://gist.github.com/mhofman/171539fa11052aae785fd19d8b382664))

## Management profile keys

- `allowRemoteScreenObservation (com.apple.applicationaccess)`: When false, turns off Screen Sharing, stops active sessions and keeps users from turning it on in System Settings. Requires macOS 10.14.4 or later. ([source](https://developer.apple.com/documentation/devicemanagement/restrictions))
- `PreventHighPerformanceConnections (com.apple.configuration.screensharing.host.settings)`: Declarative setting for macOS 14 or later. When true, blocks High Performance connections to this Mac. ([source](https://developer.apple.com/documentation/devicemanagement/screensharinghostsettings.md))
- `PreventCopyFilesFromHost (com.apple.configuration.screensharing.host.settings)`: Declarative setting for macOS 14 or later. When true, connected users cannot copy files from this Mac through screen sharing. ([source](https://developer.apple.com/documentation/devicemanagement/screensharinghostsettings.md))

## launchd jobs

- `com.apple.screensharing` (daemon): `/System/Library/LaunchDaemons/com.apple.screensharing.plist`

## Security history

- [CVE-2026-65400](https://support.apple.com/en-us/148170), fixed in macOS Tahoe 26.6.1: An attacker on the network may be able to authenticate to Screen Sharing without valid credentials. Apple names the component Screen Sharing, not this process.
- [CVE-2026-43760](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: An app may be able to access user-sensitive data. Apple names the component Screen Sharing Server, not this process.
- [CVE-2026-43777](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: A remote attacker may be able to cause a denial of service. Apple names the component Screen Sharing Server, not this process.

- MITRE ATT&CK [T1021.005](https://attack.mitre.org/techniques/T1021/005/) (detection source): Detection of VNC-based remote control via screensharingd activity in Unified Logs along with concurrent remote login activity or suspicious user interaction.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Inside the screensharingd bugs: how macOS Screen Sharing went from root file access to pre-auth compromise](https://www.iru.com/blog/inside-the-screensharingd-bugs-how-macos-screen-sharing-went-from-root-file-access-to-pre-auth-compromise) (Iru, 2026-09-02): Separates the related 2026 bugs, with a timeline and the macOS versions that fixed each.
2. [Latest macOS Update Patches Pre-Auth Remote Code Execution Screen Sharing Vulnerability](https://www.huntress.com/blog/macos-screen-sharing-rce-patched) (Huntress, 2026-08-07): Explains the 2026 flaw and lists Endpoint Security events and fields for alerts.
3. [No Country for Old Passwords](https://blog.calif.io/p/no-country-for-old-passwords) (Calif, 2026-08-10): Researchers describe two separate sign-in flaws. They explain the first and withhold details of the second, CVE-2026-65400.
4. [Apple macOS Screen Sharing flaw](https://thehackernews.com/2026/08/apple-macos-screen-sharing-flaw.html) (The Hacker News, 2026-08): Describes attacks on compromised Macs, including SSH persistence and a hidden crypto miner.
5. [Troubleshooting Screen Sharing (Advanced)](https://help.edovia.com/en/screens-5/troubleshooting/troubleshooting-screen-sharing-advanced) (Edovia): Terminal steps for a stuck service, plus a log command for failures.

## Not known yet

- Result of removing it

## Discuss screensharingd

Seen it use too much CPU, or know what is missing here? [Open an issue about screensharingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=screensharingd%3A%20&process=screensharingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22screensharingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screensharingd.md)
