---
name: "storeassetd"
summary: "Probably a background Mac App Store helper that handles store apps and purchased content. Apple does not describe it publicly."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storeassetd"
kind: agent
launchd_labels: ["com.apple.storeassetd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# storeassetd

Probably a background Mac App Store helper that handles store apps and purchased content. Apple does not describe it publicly.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Store |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about storeassetd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storeassetd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storeassetd%3A%20&process=storeassetd) |

## What it does

This launchd agent in Apple's private CommerceKit framework runs as the logged-in user, with entitlements to send install requests to storeinstalld and storeinstallagent and refer to App Store receipts and managed app installs. It also links BookKit and has a BookKit entitlement, which suggests a part in book content.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.storeassetd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storeassetd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably some App Store installs, updates or managed app installs, judging by its entitlements. We found no test that confirms this. (inferred)

## Why it gets busy

- App Store app updates. In 2015 one user saw it at 99% CPU, even after he quit the software update. ([reported](http://macithelp.blogspot.com/2015/10/slow-mac-whats-going-on.html))

## What you can do

- If managed Macs keep asking for admin credentials for storeassetd, check "Require admin password to install or update apps" in any profile with the Restrictions payload. **Risk:** Turning it off lets non-admin users install or update apps. The Jamf thread does not confirm that this solved the case. ([reported](https://community.jamf.com/t5/jamf-pro/mac-quot-storeassetd-quot-is-requesting-to-install-new-software/td-p/257486))
- If it stays busy after you quit App Store updates, quit storeassetd in Activity Monitor, as users reported in 2015 and 2016. **Risk:** May interrupt a store download or install. The reports are old and may not apply to current macOS. ([reported](http://macithelp.blogspot.com/2015/10/slow-mac-whats-going-on.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 17, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.storeassetd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.AuthorizationServices`, `com.apple.private.adid`, `com.apple.private.applemediaservices`, `com.apple.private.bookkit`, `com.apple.private.domain-extension`, `com.apple.private.fpsd.client`, `com.apple.private.launchpad.list`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.managedclient.managedapps.install`, `com.apple.private.mas-receipt-installer`, `com.apple.private.rtcreportingd`, `com.apple.private.securityd.stash`, `com.apple.private.storedownloadd.customdownloadpath`, `com.apple.private.storeinstallagent.install-request`, `com.apple.private.storeinstalld.install-request`, `com.apple.security.temporary-exception.apple-events`

</details>

## Management profile keys

- `com.apple.appstore: restrict-store-require-admin-to-install`: Restricts app installs to admin users. Deprecated in macOS 10.14. Apple does not name storeassetd here; a Jamf user suggested a similar restriction caused its password prompts. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.appstore.yaml))

## launchd jobs

- `com.apple.storeassetd` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.storeassetd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Mac\] "Storeassetd" is requesting to install new software](https://community.jamf.com/t5/jamf-pro/mac-quot-storeassetd-quot-is-requesting-to-install-new-software/td-p/257486) (Jamf Nation Community, 2022-02-01): Admins report repeated credential prompts on managed macOS 10.14.6 Macs, with one unconfirmed cause.
2. [Mac IT Help: Slow Mac - What's going on?](http://macithelp.blogspot.com/2015/10/slow-mac-whats-going-on.html) (Mac IT Help, 2015-10-23): First-hand report of high CPU use after App Store updates, with a similar case in the comments.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss storeassetd

Seen it use too much CPU, or know what is missing here? [Open an issue about storeassetd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storeassetd%3A%20&process=storeassetd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storeassetd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storeassetd.md)
