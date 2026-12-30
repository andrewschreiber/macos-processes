---
name: "FontValidator"
summary: "Checks font files for errors, for Font Book and for the App Store's check of fonts inside submitted apps."
summary_basis: documented
path: "/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/FontValidator"
kind: agent
launchd_labels: ["com.apple.ATS.FontValidator"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FontValidator

Checks font files for errors, for Font Book and for the App Store's check of fonts inside submitted apps.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/fontvalidator)

## Why it gets busy

- Installing a font in Font Book, which validates it automatically. ([support.apple.com](https://support.apple.com/guide/font-book/install-and-validate-fonts-fntbk1000/mac), inferred)
- Choosing Validate Selection or Validate File in Font Book, especially with many fonts. ([support.apple.com](https://support.apple.com/guide/font-book/install-and-validate-fonts-fntbk1000/mac), inferred)
- Running it in Terminal on a folder or app, where it searches every directory for fonts. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md), documented)

## What you can do

- If a font fails validation in Font Book, read the details in the Font Validation window. To remove it, select its checkbox and click Remove Checked. **Risk:** Deletes the font; documents and apps that use it may look different. ([support.apple.com](https://support.apple.com/guide/font-book/install-and-validate-fonts-fntbk1000/mac), documented)
- If a good font fails only from certain folders, install it from the Desktop, which a user on OS X 10.11.5 reported worked. **Risk:** Low. The 2016 report may not apply to current macOS. ([forum.glyphsapp.com](https://forum.glyphsapp.com/t/mac-font-book-validation-error-after-upgrading-to-10-11-5/4655), reported)
- For a font you ship in an app, run FontValidator with -reportType full. For code -101, re-save it in a font editor or rebuild it from source. **Risk:** Changes the font file. Keep the original and validate the new copy. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md), documented)

## Is FontValidator a virus?

The genuine FontValidator is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.FontValidator"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/FontValidator`.

## Can I disable FontValidator?

- Font Book validation would probably fail, including the check at installation. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md), inferred)
- Developers probably could not run the App Store's font check locally. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md), inferred)

## What does FontValidator do?

It looks in a font's internal tables for damaged data, missing tables, and formats a platform cannot install. A launchd agent offers it in the logged-in user's session, and developers can run it by its full path in Terminal, where it writes a JSON report.

**Starts.** On demand.

**Connected with.** Font Book, Font installation, App Store font validation for developers.

**History.** Apple sandboxed FontValidator in OS X 10.11.5 (2016) as a security fix. Version 3.5, with the command options in Apple's technote, ships with macOS 27.2 and later.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.ATS.FontValidator`.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.ats`
- `com.apple.private.ats.validation`

</details>

## launchd jobs

- `com.apple.ATS.FontValidator` (agent), session: Aqua, CryptexContainer: `/System/Library/LaunchAgents/com.apple.FontValidator.plist`

## Security history

- [CVE-2016-1797](https://support.apple.com/en-ge/103624), fixed in OS X El Capitan 10.11.5: An application may be able to execute arbitrary code with system privileges.

## Discussion elsewhere

1. [TN3214: Validating the fonts you ship in your app](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md) (developer.apple.com, 2026-10-01): Apple's guide to the command options, JSON report, result codes, and fixes for each kind of font failure.
2. [Mac Font Book validation error after upgrading to 10.11.5](https://forum.glyphsapp.com/t/mac-font-book-validation-error-after-upgrading-to-10-11-5/4655) (forum.glyphsapp.com, 2016-06-24): Font makers trace false Font Book errors to sandbox denials, with Console logs and a workaround.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about FontValidator](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FontValidator%3A%20&process=FontValidator) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FontValidator%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
