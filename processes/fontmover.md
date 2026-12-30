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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/fontmover)

## Why it gets busy

- Probably runs when fonts are installed for all users. (inferred)

## What you can do

- If installs for all users fail, set Default install location to Current User in Font Book \> Settings \> Installation, then reinstall the font. **Risk:** The font is available only to your account, in ~/Library/Fonts. Apple documents the setting; its use as a workaround here is inferred. ([support.apple.com](https://support.apple.com/guide/font-book/fntbk1004/mac), inferred)
- On macOS 10.15 Catalina, a 2020 mailing list post fixed failed installs to Computer by adding fontmover to Full Disk Access in Security & Privacy. **Risk:** Gives a root helper wide access to user data; the post suggests removing it after the install. We found no report that current macOS needs it. (reported)

## Is fontmover a virus?

The genuine fontmover is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.fontmover"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/fontmover`.

## Can I disable fontmover?

- Installing fonts for all users into /Library/Fonts would probably fail. (inferred)

## What does fontmover do?

This launchd daemon runs as root, answers on the Mach service com.apple.fontmover, and per its man page should not be run manually. It holds a private privacy (TCC) entitlement, which a researcher who analyzed the macOS 12 era version reported gave it Full Disk Access.

**Starts.** On demand.

**Connected with.** Font Book, Installing fonts for All Users.

**History.** First appeared in Mac OS X 10.6, per the man page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.fontmover`.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## Files

- `/Library/Fonts/`: Shared folder for fonts Font Book installs for All Users; installing there requires an administrator password. ([source](https://support.apple.com/guide/font-book/fntbk1004/mac))

## launchd jobs

- `com.apple.fontmover` (daemon): `/System/Library/LaunchDaemons/com.apple.fontmover.plist`

## Security history

- [CVE-2022-32902](https://support.apple.com/HT213444), fixed in macOS Monterey 12.6: An app may be able to bypass Privacy preferences. Apple names the component ATS, not this process.
- [CVE-2019-8837](https://support.apple.com/HT210788), fixed in macOS Catalina 10.15.2, Security Update 2019-002 Mojave, Security Update 2019-007 High Sierra: A malicious application may be able to access restricted files. Apple names the component ATS, not this process.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about fontmover](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fontmover%3A%20&process=fontmover) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fontmover%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
