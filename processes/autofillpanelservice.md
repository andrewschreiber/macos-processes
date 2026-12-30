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

macOS 14, 15, 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/autofillpanelservice)

## Is AutoFillPanelService a virus?

The genuine AutoFillPanelService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AutoFillPanelService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AutoFillUI.framework/Contents/AutoFillPanelService.app/Contents/MacOS/AutoFillPanelService`.

## Can I disable AutoFillPanelService?

- The AutoFill panel would probably not appear in app text fields. (inferred)

**Supported way to turn it off.** System Settings \> General \> AutoFill & Passwords \> AutoFill Passwords and Passkeys turns off password and passkey AutoFill. No source confirms that it stops this process or contact and card AutoFill.

## What does AutoFillPanelService do?

The launchd agent com.apple.AutoFillPanel runs this app bundle from Apple's private AutoFillUI framework as the logged-in user and offers the Mach service com.apple.rti-autofill. Its entitlements cover contacts, payment cards, keychain groups, authentication and a private AutoFill panel right; no Apple page or public report naming it was found.

**Starts.** On demand.

**Connected with.** AutoFill in app text fields, Saved passwords and passkeys, Contact AutoFill, Payment card AutoFill.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 18, among them private user data (3), credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.rti-autofill`.

<details><summary>All 18 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Credentials and keys**

- `com.apple.private.LocalAuthentication.CallerPID`
- `keychain-access-groups`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.payment.all-access`
- `com.apple.payment.fpan-card`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.SafariPlatformSupport.system-autofill`
- `com.apple.private.email`
- `com.apple.private.imcore.imagent`
- `com.apple.private.octagon`
- `com.apple.private.skylight.autofill-panel`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Management profile keys

- `allowPasswordAutoFill (com.apple.applicationaccess)`: If false, turns off saved password prompts in Safari or apps and strong password suggestions, but not contact and card AutoFill in Safari. Apple does not name this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AutoFillPanel` (agent): `/System/Library/LaunchAgents/com.apple.AutoFillPanel.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AutoFillPanelService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AutoFillPanelService%3A%20&process=AutoFillPanelService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AutoFillPanelService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
