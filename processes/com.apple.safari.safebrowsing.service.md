---
name: "com.apple.Safari.SafeBrowsing.Service"
summary: "Updates the databases behind Safari's fraudulent website warnings, which Safari and other apps use to check for suspected phishing and malware sites."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/SafariSafeBrowsing.framework/com.apple.Safari.SafeBrowsing.Service"
kind: agent
launchd_labels: ["com.apple.Safari.SafeBrowsing.Service"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Safari.SafeBrowsing.Service

Updates the databases behind Safari's fraudulent website warnings, which Safari and other apps use to check for suspected phishing and malware sites.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Safari, Warn when visiting a fraudulent website (Safari Security settings), Apps that show web pages with WebKit |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.Safari.SafeBrowsing.Service](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Safari.SafeBrowsing.Service%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Safari.SafeBrowsing.Service%3A%20&process=com.apple.Safari.SafeBrowsing.Service) |

## What it does

This launch agent runs as the logged-in user. Developers who studied it report that it keeps lists of hash prefixes, not full addresses, and checks these before asking a provider.

**History.** The man page is dated December 26, 2016, and user reports of crashes date from around macOS 10.12.2 Sierra.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Safari.SafeBrowsing"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SafariSafeBrowsing.framework/com.apple.Safari.SafeBrowsing.Service`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0.21 s in 30 minutes, 1.17 s in the first hour after startup |
| Wakeups, idle desktop | 68 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- WebKit's fraudulent website warning does not appear in an app that cannot reach this service, as a developer saw in a sandboxed app on macOS 27. ([reported](https://github.com/ai-ecoverse/sliccy-browser/issues/82))
- The local databases would probably go out of date, so newly listed sites could be missed. (inferred)

**Supported way to turn it off.** Safari \> Settings \> Security \> Warn when visiting a fraudulent website. Turning it off removes Safari's phishing warnings. No source found confirms that it also stops this process.

## Why it gets busy

- Periodic background database updates. (documented)
- Update requests to each provider about every half hour, as reported by the developer of a lookup tool. ([reported](https://github.com/melomac/safebrowsing))
- A visited address matches a local hash prefix, prompting a full-hash check with the provider. ([reported](https://github.com/pmarkowsky/safecurl))

**Normal or not?** Some activity while Safari is closed is expected: the man page says it updates its databases periodically in the background.

## What you can do

- For repeated "quit unexpectedly" alerts, users on macOS Sierra deleted the contents of the Google folder inside com.apple.Safari.SafeBrowsing under /private/var/folders. They say it is recreated automatically. **Risk:** Old user workaround, not Apple advice; one user said the crash came back. The commands ran as root, so a wrong path can delete other data. Local lists are missing until rebuilt. ([reported](https://web.archive.org/web/20261116210732/https://discussions.apple.com/thread/7789030), not rechecked)

## What it can reach

- **Entitlements:** 12, among them protected system storage (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.Safari.SafeBrowsing.Service`.
- **Network:** It contacts providers for database updates and full-hash checks. Apple says Safari may send information calculated from the website address to Google Safe Browsing and Apple, and also Tencent if the region is China mainland or Hong Kong. The actual address is never shared with the provider, but Google or Tencent may log the IP address. One developer reports that traffic to Apple goes through a relay from networkserviceproxy.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`, `com.apple.private.security.storage.SafariSafeBrowsing`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.CommCenter.fine-grained`, `com.apple.duet.activityscheduler.allow`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.private.security.signal-exempt`, `com.apple.security.exception.mach-lookup.global-name`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `/private/var/folders/.../com.apple.Safari.SafeBrowsing`: Provider databases, including a Google subfolder, as reported by users on macOS Sierra. The location on current macOS is not confirmed. ([source](https://web.archive.org/web/20261116210732/https://discussions.apple.com/thread/7789030))

## launchd jobs

- `com.apple.Safari.SafeBrowsing.Service` (agent): `/System/Library/LaunchAgents/com.apple.Safari.SafeBrowsing.Service.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Sliccy Browser for Mac doesn't warn about fraudulent websites](https://github.com/ai-ecoverse/sliccy-browser/issues/82) (GitHub, 2026-12-28): Shows sandbox log lines and tests when an app is refused access.
2. [safecurl](https://github.com/pmarkowsky/safecurl) (GitHub, 2026): Explains lookups, from reverse engineering on macOS 27.2.
3. [safebrowsing: Look up domains or URLs with the Safe Browsing service on macOS](https://github.com/melomac/safebrowsing) (GitHub, 2026): Covers update timing, providers, the relay to Apple, and use by xprotectd.
4. [fix(core): on the Mac, pages in Safari's engine ask Apple's site-safety service about no site](https://github.com/MartinPTielemans/ilo/pull/2328) (GitHub, 2026-11-10): Traces a lookup from a WebKit app and names the controlling WebKit preference.

## Not known yet

- Result of removing it

## Discuss com.apple.Safari.SafeBrowsing.Service

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Safari.SafeBrowsing.Service](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Safari.SafeBrowsing.Service%3A%20&process=com.apple.Safari.SafeBrowsing.Service) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Safari.SafeBrowsing.Service%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.safari.safebrowsing.service.md)
