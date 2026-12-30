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

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/swcd)

## Why it gets busy

- After an app with associated domains is installed, the system tries to download and verify each domain's association file. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/xcode/supporting-associated-domains.json), documented)
- Devices look for new association files about once per week after an app is installed. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/xcode/supporting-associated-domains.json), documented)

**Normal or not?** Connections to Apple's association file servers after an app install, or about weekly, fit Apple's description. To watch validation and see errors, Microsoft suggests: sudo swcutil watch --verbose

## What you can do

- For your own domain, test the download with sudo swcutil dl -d \<domain\>, then check the file's contents with sudo swcutil verify -d \<domain\> -j \<file\>. **Risk:** Low. These commands only diagnose and do not repair a wrong file on the server. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/technotes/tn3155-debugging-universal-links.json), documented)
- On managed networks, exempt app-site-association.cdn-apple.com and app-site-association.networking.apple from HTTPS inspection. **Risk:** Your inspection tool no longer sees traffic content for these two hosts. ([support.apple.com](https://support.apple.com/en-us/101555), documented)
- If a single sign-on extension stops activating after a macOS update, Microsoft advises sudo killall swcd, then sudo swcutil reset. **Risk:** Microsoft lists none on this page. The reset probably affects other apps' associated domains too. ([learn.microsoft.com](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension), reported)
- If an app's association file is outdated, reinstall the app to download a newer copy. **Risk:** Can remove the app's local data. Apple's CDN may still hold the old file, and Apple offers no direct way to invalidate it. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/technotes/tn3155-debugging-universal-links.json), documented)

## Is swcd a virus?

The genuine swcd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.swcd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/swcd`.

## Can I disable swcd?

- With its connections blocked, a newly installed app's universal links may not be set up. One developer saw this with the Twitter app. ([lapcatsoftware.com](https://lapcatsoftware.com/articles/universal-links2.html), reported)
- Microsoft's Enterprise SSO extension may not work properly without validated associated domains. ([learn.microsoft.com](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-mac-sso-extension-plugin), reported)
- Probably password sharing between an app and its website, because swcd provides the Shared Web Credentials service. (inferred)

## What does swcd do?

An app lists its domains in an entitlement, and each site names its apps in an apple-app-site-association file. Managed single sign-on extensions depend on the same validation, through the authsrv service.

**Starts.** On demand.

**Connected with.** Universal links (web links that open in an app), Shared web credentials and Password AutoFill, Handoff between apps and websites, Enterprise single sign-on extensions and Platform SSO.

**History.** Its man page is dated November 20, 2016. Since macOS 11, association files come from an Apple-managed CDN, not directly from each website.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.8 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.SharedWebCredentials`.
- **Network:** Downloads association files from app-site-association.cdn-apple.com and app-site-association.networking.apple, port 443. Developer mode or a managed direct-download setting makes the Mac contact the domain itself. Apple says its services fail connections that use HTTPS inspection.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.com.apple.swc.data-vault`

**Other**

- `application-identifier`
- `com.apple.private.security.daemon-container`

</details>

## Management profile keys

- `com.apple.associated-domains: Configuration`: Required array mapping app identifiers to associated domains, each written as service:domain. macOS 10.15 and later. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/associateddomains.json))
- `com.apple.associated-domains: Configuration > EnableDirectDownloads`: If true, the Mac downloads the domain's data directly, bypassing the CDN. Works only if the app's entitlement uses ?mode=managed. macOS 11 and later. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/associateddomains/configurationitem.json))

## launchd jobs

- `com.apple.swcd` (agent): `/System/Library/LaunchAgents/com.apple.swcd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Troubleshooting the Microsoft Enterprise SSO Extension plugin on Apple devices](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-mac-sso-extension-plugin) (Microsoft Learn, 2026-06-15): Shows how to read swcd validation output and find TLS inspection problems on managed Macs.
2. [Universal Links Revisited](https://lapcatsoftware.com/articles/universal-links2.html) (lapcatsoftware.com, 2023-01-16): A Mac developer shows swcd connecting after an app install and how blocking it affects universal links.
3. [macOS Platform single sign-on known issues and troubleshooting](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-macos-platform-single-sign-on-extension) (Microsoft Learn, 2026-12-08): Lists hosts to exempt from TLS inspection and the swcd reset after a system update.

## What is missing

A supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about swcd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=swcd%3A%20&process=swcd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22swcd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
