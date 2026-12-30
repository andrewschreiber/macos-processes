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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Font Book, Font installation, App Store font validation for developers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about FontValidator](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FontValidator%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FontValidator%3A%20&process=FontValidator) |

## What it does

It looks in a font's internal tables for damaged data, missing tables, and formats a platform cannot install. A launchd agent offers it in the logged-in user's session, and developers can run it by its full path in Terminal, where it writes a JSON report.

**History.** Apple sandboxed FontValidator in OS X 10.11.5 (2016) as a security fix. Version 3.5, with the command options in Apple's technote, ships with macOS 27.2 and later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FontValidator"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/ATS.framework/Versions/A/Support/FontValidator`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Font Book validation would probably fail, including the check at installation. ([inferred](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md))
- Developers probably could not run the App Store's font check locally. ([inferred](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md))

## Why it gets busy

- Installing a font in Font Book, which validates it automatically. ([inferred](https://support.apple.com/guide/font-book/install-and-validate-fonts-fntbk1000/mac))
- Choosing Validate Selection or Validate File in Font Book, especially with many fonts. ([inferred](https://support.apple.com/guide/font-book/install-and-validate-fonts-fntbk1000/mac))
- Running it in Terminal on a folder or app, where it searches every directory for fonts. ([documented](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md))

## What you can do

- If a font fails validation in Font Book, read the details in the Font Validation window. To remove it, select its checkbox and click Remove Checked. **Risk:** Deletes the font; documents and apps that use it may look different. ([documented](https://support.apple.com/guide/font-book/install-and-validate-fonts-fntbk1000/mac))
- If a good font fails only from certain folders, install it from the Desktop, which a user on OS X 10.11.5 reported worked. **Risk:** Low. The 2016 report may not apply to current macOS. ([reported](https://forum.glyphsapp.com/t/mac-font-book-validation-error-after-upgrading-to-10-11-5/4655))
- For a font you ship in an app, run FontValidator with -reportType full. For code -101, re-save it in a font editor or rebuild it from source. **Risk:** Changes the font file. Keep the original and validate the new copy. ([documented](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.ATS.FontValidator`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.ats`, `com.apple.private.ats.validation`

</details>

## launchd jobs

- `com.apple.ATS.FontValidator` (agent), session: Aqua, CryptexContainer: `/System/Library/LaunchAgents/com.apple.FontValidator.plist`

## Security history

- [CVE-2016-1797](https://support.apple.com/en-ge/103624), fixed in OS X El Capitan 10.11.5: An application may be able to execute arbitrary code with system privileges.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [TN3214: Validating the fonts you ship in your app](https://developer.apple.com/documentation/technotes/tn3214-validating-the-fonts-you-ship-in-your-app.md) (developer.apple.com, 2026-10-01): Apple's guide to the command options, JSON report, result codes, and fixes for each kind of font failure.
2. [Mac Font Book validation error after upgrading to 10.11.5](https://forum.glyphsapp.com/t/mac-font-book-validation-error-after-upgrading-to-10-11-5/4655) (forum.glyphsapp.com, 2016-06-24): Font makers trace false Font Book errors to sandbox denials, with Console logs and a workaround.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss FontValidator

Seen it use too much CPU, or know what is missing here? [Open an issue about FontValidator](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FontValidator%3A%20&process=FontValidator) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FontValidator%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fontvalidator.md)
