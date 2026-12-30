---
name: "CFNetworkAgent"
summary: "Runs proxy auto-configuration (PAC) scripts for apps using Apple's networking code. Apple's man page calls it the network compatibility daemon."
summary_basis: reported
path: "/System/Library/Frameworks/CFNetwork.framework/Versions/A/Support/CFNetworkAgent"
kind: daemon
launchd_labels: ["com.apple.cfnetwork.cfnetworkagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CFNetworkAgent

Runs proxy auto-configuration (PAC) scripts for apps using Apple's networking code. Apple's man page calls it the network compatibility daemon.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Automatic proxy configuration (PAC file), Auto proxy discovery, Network settings, Proxies |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about CFNetworkAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CFNetworkAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CFNetworkAgent%3A%20&process=CFNetworkAgent) |

## What it does

The man page says it probes networks for compatibility with system networking mechanisms and that users should not run it manually. It runs as root from a launchd daemon job and on macOS 27.3 links JavaScriptCore, Apple's JavaScript engine, while a 2017 WebKit bug report says it processes PAC files for apps that use NSURLSession.

**History.** The man page is dated October 25, 2016. In July 2017 WebKit changed its network process sandbox to allow access to it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cfnetwork.CFNetworkAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CFNetwork.framework/Versions/A/Support/CFNetworkAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Network loads may fail on networks that rely on a PAC file, as in some enterprise and education environments when WebKit's sandbox blocked access to this process. ([reported](https://bugs.webkit.org/show_bug.cgi?id=174320))

**Supported way to turn it off.** System Settings \> Network \> (network service) \> Details \> Proxies: Auto proxy discovery and Automatic proxy configuration. No switch for the process itself is known.

## Why it gets busy

- The PAC file's server name cannot be found. A 2021 log from macOS 10.13.6 shows repeated "PAC Fetch failed" messages, with new attempts seconds apart. ([reported](https://community.roonlabs.com/t/software-crashing/151516/1))

## What you can do

- If the log shows "PAC Fetch failed", check in the Proxies settings of the network service in use that the automatic proxy configuration URL is correct and reachable. **Risk:** Checking changes nothing. A wrong URL can break web access where the proxy is needed. ([inferred](https://support.apple.com/guide/mac-help/mchlp2591))
- If your network does not use a proxy, turn off Automatic proxy configuration and Auto proxy discovery for that service. **Risk:** Sites and apps may stop connecting on work or school networks that need a proxy. Ask the network administrator first. ([inferred](https://support.apple.com/guide/mac-help/mchlp2591))

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.cfnetwork.cfnetworkagent`.
- **Network:** It downloads the configured PAC file from its host server. A 2021 user log shows these fetches and their failures under this process name.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.network.socket-delegate`

**Other:** `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.application-identifier`, `com.apple.private.dnssd.prohibit-encrypted-dns`, `com.apple.private.necp.match`, `com.apple.security.cs.allow-jit`

</details>

## Management profile keys

- `ProxyAutoConfigEnable (com.apple.SystemConfiguration)`: Turns on automatic proxy configuration, not the process directly. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.SystemConfiguration.yaml))
- `ProxyAutoConfigURLString (com.apple.SystemConfiguration)`: Sets the automatic proxy configuration URL. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.SystemConfiguration.yaml))
- `ProxyPACURL (com.apple.proxy.http.global)`: Sets the PAC file URL for a global HTTP proxy. From macOS 10.15, only http:// and https:// URLs are allowed. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.proxy.http.global.yaml))

## launchd jobs

- `com.apple.cfnetwork.cfnetworkagent` (daemon): `/System/Library/LaunchDaemons/com.apple.cfnetwork.cfnetworkagent.plist`

## Security history

- [CVE-2021-30966](https://support.apple.com/en-us/102874), fixed in macOS Monterey 12.1: User traffic might unexpectedly be leaked to a proxy server despite PAC configurations. Apple's entry does not name this process. Apple names the component CFNetwork Proxies, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[WK2\]\[macOS\] Allow access to com.apple.cfnetwork.cfnetworkagent in the Network Process](https://bugs.webkit.org/show_bug.cgi?id=174320) (WebKit Bugzilla, 2017-07-10): States what the process does and includes the WebKit sandbox patch.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss CFNetworkAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about CFNetworkAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CFNetworkAgent%3A%20&process=CFNetworkAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CFNetworkAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cfnetworkagent.md)
