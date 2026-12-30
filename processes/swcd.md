---
name: "swcd"
summary: "Checks which apps and websites belong together, for Associated Domains features such as universal links and shared web credentials."
summary_basis: documented
path: "/usr/libexec/swcd"
kind: agent
launchd_labels: ["com.apple.swcd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# swcd

Checks which apps and websites belong together, for Associated Domains features such as universal links and shared web credentials.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Universal links (web links that open in an app), Shared web credentials and Password AutoFill, Handoff between apps and websites, Enterprise single sign-on extensions and Platform SSO |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about swcd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swcd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swcd%3A%20&process=swcd) |

## What it does

An app lists its domains in an entitlement, and each site names its apps in an apple-app-site-association file. Managed single sign-on extensions depend on the same validation, through the authsrv service.

**History.** Its man page is dated November 20, 2016. Since macOS 11, association files come from an Apple-managed CDN, not directly from each website.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.swcd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/swcd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.8 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- With its connections blocked, a newly installed app's universal links may not be set up. One developer saw this with the Twitter app. ([reported](https://lapcatsoftware.com/articles/universal-links2.html))
- Microsoft's Enterprise SSO extension may not work properly without validated associated domains. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-mac-sso-extension-plugin))
- Probably password sharing between an app and its website, because swcd provides the Shared Web Credentials service. (inferred)

## Why it gets busy

- After an app with associated domains is installed, the system tries to download and verify each domain's association file. ([documented](https://developer.apple.com/tutorials/data/documentation/xcode/supporting-associated-domains.json))
- Devices look for new association files about once per week after an app is installed. ([documented](https://developer.apple.com/tutorials/data/documentation/xcode/supporting-associated-domains.json))

**Normal or not?** Connections to Apple's association file servers after an app install, or about weekly, fit Apple's description. To watch validation and see errors, Microsoft suggests: sudo swcutil watch --verbose

## What you can do

- For your own domain, test the download with sudo swcutil dl -d \<domain\>, then check the file's contents with sudo swcutil verify -d \<domain\> -j \<file\>. **Risk:** Low. These commands only diagnose and do not repair a wrong file on the server. ([documented](https://developer.apple.com/tutorials/data/documentation/technotes/tn3155-debugging-universal-links.json))
- On managed networks, exempt app-site-association.cdn-apple.com and app-site-association.networking.apple from HTTPS inspection. **Risk:** Your inspection tool no longer sees traffic content for these two hosts. ([documented](https://support.apple.com/en-us/101555))
- If a single sign-on extension stops activating after a macOS update, Microsoft advises sudo killall swcd, then sudo swcutil reset. **Risk:** Microsoft lists none on this page. The reset probably affects other apps' associated domains too. ([reported](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension))
- If an app's association file is outdated, reinstall the app to download a newer copy. **Risk:** Can remove the app's local data. Apple's CDN may still hold the old file, and Apple offers no direct way to invalidate it. ([documented](https://developer.apple.com/tutorials/data/documentation/technotes/tn3155-debugging-universal-links.json))

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.SharedWebCredentials`.
- **Network:** Downloads association files from app-site-association.cdn-apple.com and app-site-association.networking.apple, port 443. Developer mode or a managed direct-download setting makes the Mac contact the domain itself. Apple says its services fail connections that use HTTPS inspection.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.com.apple.swc.data-vault`

**Other:** `application-identifier`, `com.apple.private.security.daemon-container`

</details>

## Management profile keys

- `com.apple.associated-domains: Configuration`: Required array mapping app identifiers to associated domains, each written as service:domain. macOS 10.15 and later. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/associateddomains.json))
- `com.apple.associated-domains: Configuration > EnableDirectDownloads`: If true, the Mac downloads the domain's data directly, bypassing the CDN. Works only if the app's entitlement uses ?mode=managed. macOS 11 and later. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/associateddomains/configurationitem.json))

## launchd jobs

- `com.apple.swcd` (agent): `/System/Library/LaunchAgents/com.apple.swcd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Troubleshooting the Microsoft Enterprise SSO Extension plugin on Apple devices](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-mac-sso-extension-plugin) (Microsoft Learn, 2026-06-15): Shows how to read swcd validation output and find TLS inspection problems on managed Macs.
2. [Universal Links Revisited](https://lapcatsoftware.com/articles/universal-links2.html) (lapcatsoftware.com, 2023-01-16): A Mac developer shows swcd connecting after an app install and how blocking it affects universal links.
3. [macOS Platform single sign-on known issues and troubleshooting](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension) (Microsoft Learn, 2026-12-08): Lists hosts to exempt from TLS inspection and the swcd reset after a system update.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss swcd

Seen it use too much CPU, or know what is missing here? [Open an issue about swcd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swcd%3A%20&process=swcd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swcd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/swcd.md)
