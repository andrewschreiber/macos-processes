---
name: "AutoFillPanelService"
summary: "Probably shows the system AutoFill panel, which offers saved passwords, contact details and payment cards in app text fields."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AutoFillUI.framework/Contents/AutoFillPanelService.app/Contents/MacOS/AutoFillPanelService"
kind: agent
launchd_labels: ["com.apple.AutoFillPanel"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AutoFillPanelService

Probably shows the system AutoFill panel, which offers saved passwords, contact details and payment cards in app text fields.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | AutoFill in app text fields, Saved passwords and passkeys, Contact AutoFill, Payment card AutoFill |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AutoFillPanelService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AutoFillPanelService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AutoFillPanelService%3A%20&process=AutoFillPanelService) |

## What it does

The launchd agent com.apple.AutoFillPanel runs this app bundle from Apple's private AutoFillUI framework as the logged-in user and offers the Mach service com.apple.rti-autofill. Its entitlements cover contacts, payment cards, keychain groups, authentication and a private AutoFill panel right; no Apple page or public report naming it was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AutoFillPanelService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AutoFillUI.framework/Contents/AutoFillPanelService.app/Contents/MacOS/AutoFillPanelService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The AutoFill panel would probably not appear in app text fields. (inferred)

**Supported way to turn it off.** System Settings \> General \> AutoFill & Passwords \> AutoFill Passwords and Passkeys turns off password and passkey AutoFill. No source confirms that it stops this process or contact and card AutoFill.

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 18, among them private user data (3), credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.rti-autofill`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerPID`, `keychain-access-groups`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.payment.all-access`, `com.apple.payment.fpan-card`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.SafariPlatformSupport.system-autofill`, `com.apple.private.email`, `com.apple.private.imcore.imagent`, `com.apple.private.octagon`, `com.apple.private.skylight.autofill-panel`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Management profile keys

- `allowPasswordAutoFill (com.apple.applicationaccess)`: If false, turns off saved password prompts in Safari or apps and strong password suggestions, but not contact and card AutoFill in Safari. Apple does not name this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AutoFillPanel` (agent): `/System/Library/LaunchAgents/com.apple.AutoFillPanel.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AutoFillPanelService

Seen it use too much CPU, or know what is missing here? [Open an issue about AutoFillPanelService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AutoFillPanelService%3A%20&process=AutoFillPanelService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AutoFillPanelService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/autofillpanelservice.md)
