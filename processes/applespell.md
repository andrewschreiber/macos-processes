---
name: "AppleSpell"
summary: "Checks spelling and supports autocorrection for apps that use the system spell checker."
summary_basis: reported
path: "/System/Library/Services/AppleSpell.service/Contents/MacOS/AppleSpell"
kind: agent
launchd_labels: ["com.apple.applespell"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleSpell

Checks spelling and supports autocorrection for apps that use the system spell checker.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Check spelling, Correct spelling automatically, Learn Spelling and Unlearn Spelling, Edit \> Spelling and Grammar menu in apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about AppleSpell](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleSpell%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleSpell%3A%20&process=AppleSpell) |

## What it does

It is the main macOS spell server, according to a security researcher, and runs as a per-user launch agent shared by many apps. Its entitlements also cover contacts, calendar suggestions and text replacements, probably to recognize personal names and terms.

**History.** AppleSpell began to use a Group Container around the time of a security patch, according to researcher Noah Gregory. He gives no macOS version. In 2016, its learned words were in ~/Library/Spelling.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleSpell"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Services/AppleSpell.service/Contents/MacOS/AppleSpell`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Spell checking and suggestions probably stop in apps that use the system spell checker. (inferred)
- Autocorrection probably stops working. (inferred)

**Supported way to turn it off.** System Settings \> Keyboard \> Text Input \> Edit \> Correct spelling automatically. This turns off autocorrection only, not all spell checking.

## Why it gets busy

- Typing or checking text in apps that use it. (inferred)
- Users on macOS High Sierra reported 100% CPU, very large memory use and slow input fields in Safari, with no confirmed cause. ([reported](https://web.archive.org/web/20261117112400/https://discussions.apple.com/thread/8127258), not rechecked)
- One user reported high CPU use and overheating from around the upgrade to macOS 14.5, but was not sure the update was the cause. ([reported](https://web.archive.org/web/20261118133715/https://discussions.apple.com/thread/255653880), not rechecked)

**Normal or not?** Usually light on resources, according to How-To Geek, though some users have reported high use. No source found gives a firm limit.

## What you can do

- If it uses a lot of resources, try turning off automatic correction, which might help. **Risk:** No automatic typo correction; may not stop all AppleSpell activity. ([reported](https://www.howtogeek.com/358145/what-is-applespell-and-why-is-it-running-on-my-mac))
- Restart it: run killall AppleSpell in Terminal. **Risk:** Save documents first. Spell checking may pause briefly in open apps, and high use can return if the cause remains. ([reported](https://www.howtogeek.com/358145/what-is-applespell-and-why-is-it-running-on-my-mac))
- If it accepts a misspelled word, select the word in TextEdit, open the shortcut menu and choose Unlearn Spelling. **Risk:** The word is marked as misspelled again. The option may not appear for every word. ([reported](https://talk.tidbits.com/t/how-to-unlearn-spelling-of-a-word-on-macos-in-2026/33899))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, reminders, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 23, among them private user data (4), security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.applespell`, `mul-xpc (Apple)_OpenStep`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Other:** `application-identifier`, `com.apple.MobileAsset.LinguisticData`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.people`, `com.apple.keyboardservices.textreplacement.allow`, `com.apple.private.allow-weak-reply-port`, `com.apple.private.dprivacyd.allow`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.suggestions`, `com.apple.private.suggestions.contacts`, `com.apple.private.suggestions.events`, `com.apple.proactive.PersonalizationPortrait.Connections`, `com.apple.proactive.PersonalizationPortrait.Contact`, `com.apple.proactive.PersonalizationPortrait.Event`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.proactive.PersonalizationPortrait.QuickType`, `com.apple.security.application-groups`, `com.apple.trial.client`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.AppleSpell/Library/Spelling/dynamic-text.dat`: Holds learned words, according to users in 2026, one of whom removed a misspelling by editing it. Not a plain text list. ([source](https://talk.tidbits.com/t/how-to-unlearn-spelling-of-a-word-on-macos-in-2026/33899))
- `~/Library/Group Containers/group.com.apple.AppleSpell/Library/Spelling/LocalDictionary`: Older plain text list of learned words. In 2026, one user found that editing it had no visible effect. ([source](https://talk.tidbits.com/t/how-to-unlearn-spelling-of-a-word-on-macos-in-2026/33899))
- `~/Library/Spelling/LocalDictionary`: Learned word list in 2016, one word per line. AppleSpell had to be quit before it saw edits. ([source](https://tidbits.com/2016/02/03/how-to-unlearn-misspellings-and-sync-your-user-dictionary-in-os-x/))

## launchd jobs

- `com.apple.applespell` (agent): `/System/Library/LaunchAgents/com.apple.applespell.plist`

## Security history

- [CVE-2025-43266](https://support.apple.com/en-us/124149), fixed in macOS Sequoia 15.6: An app may be able to break out of its sandbox. Apple names the component NSSpellChecker, not this process.
- [CVE-2024-27887](https://support.apple.com/en-us/120895), fixed in macOS Sonoma 14.4: An app may be able to access user-sensitive data. Apple names the component NSSpellChecker, not this process.
- [CVE-2023-32444](https://support.apple.com/en-us/120331), fixed in macOS Ventura 13.5: A sandboxed process may be able to circumvent sandbox restrictions. Apple names the component NSSpellChecker, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [DirtyDict: Escaping the macOS Sandbox and wrecking havoc](https://wts.dev/posts/dirtydict/) (wts.dev, 2025-12-18): Explains how several spell server flaws relate and how Apple patched each one.
2. [WebKit bug 122329](https://bugs.webkit.org/show_bug.cgi?id=122329) (WebKit Bugzilla, 2013-10-04): WebKit tests preflighted the spell checker before each test. Launches timed out while launchservicesd was busy with AppleSpell registrations.
3. [How to unlearn spelling of a word on macOS in 2026?](https://talk.tidbits.com/t/how-to-unlearn-spelling-of-a-word-on-macos-in-2026/33899) (TidBITS Talk, 2026-07-29): Users compare old and new learned word files and test which takes effect.
4. [How to Unlearn Misspellings and Sync Your User Dictionary in OS X](https://tidbits.com/2016/02/03/how-to-unlearn-misspellings-and-sync-your-user-dictionary-in-os-x/) (TidBITS, 2016-02-03): Covers editing and copying the older learned word list, with comments on language-specific files.

## Not known yet

- Result of removing it
- What it connects to

## Discuss AppleSpell

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleSpell](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleSpell%3A%20&process=AppleSpell) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleSpell%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applespell.md)
