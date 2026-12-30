---
name: "fontmover"
summary: "Moves font files for the font server, fontd; a security researcher's analysis says it copies them into /Library/Fonts."
summary_basis: documented
path: "/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/fontmover"
kind: daemon
launchd_labels: ["com.apple.fontmover"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fontmover

Moves font files for the font server, fontd; a security researcher's analysis says it copies them into /Library/Fonts.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Font Book, Installing fonts for All Users |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about fontmover](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fontmover%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fontmover%3A%20&process=fontmover) |

## What it does

This launchd daemon runs as root, answers on the Mach service com.apple.fontmover, and per its man page should not be run manually. It holds a private privacy (TCC) entitlement, which a researcher who analyzed the macOS 12 era version reported gave it Full Disk Access.

**History.** First appeared in Mac OS X 10.6, per the man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fontmover"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/fontmover`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Installing fonts for all users into /Library/Fonts would probably fail. (inferred)

## Why it gets busy

- Probably runs when fonts are installed for all users. (inferred)

## What you can do

- If installs for all users fail, set Default install location to Current User in Font Book \> Settings \> Installation, then reinstall the font. **Risk:** The font is available only to your account, in ~/Library/Fonts. Apple documents the setting; its use as a workaround here is inferred. ([inferred](https://support.apple.com/guide/font-book/fntbk1004/mac))
- On macOS 10.15 Catalina, a 2020 mailing list post fixed failed installs to Computer by adding fontmover to Full Disk Access in Security & Privacy. **Risk:** Gives a root helper wide access to user data; the post suggests removing it after the install. We found no report that current macOS needs it. (reported)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.fontmover`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## Files

- `/Library/Fonts/`: Shared folder for fonts Font Book installs for All Users; installing there requires an administrator password. ([source](https://support.apple.com/guide/font-book/fntbk1004/mac))

## launchd jobs

- `com.apple.fontmover` (daemon): `/System/Library/LaunchDaemons/com.apple.fontmover.plist`

## Security history

- [CVE-2022-32902](https://support.apple.com/HT213444), fixed in macOS Monterey 12.6: An app may be able to bypass Privacy preferences. Apple names the component ATS, not this process.
- [CVE-2019-8837](https://support.apple.com/HT210788), fixed in macOS Catalina 10.15.2, Security Update 2019-002 Mojave, Security Update 2019-007 High Sierra: A malicious application may be able to access restricted files. Apple names the component ATS, not this process.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss fontmover

Seen it use too much CPU, or know what is missing here? [Open an issue about fontmover](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fontmover%3A%20&process=fontmover) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fontmover%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fontmover.md)
