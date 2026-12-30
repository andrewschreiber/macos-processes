---
name: "mbusertrampoline"
summary: "Setup Assistant helper that passes calls between the temporary setup account, _mbsetupuser, and the actual user account."
summary_basis: documented
path: "/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbusertrampoline"
kind: daemon
launchd_labels: ["com.apple.mbusertrampoline"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mbusertrampoline

Setup Assistant helper that passes calls between the temporary setup account, \_mbsetupuser, and the actual user account.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Setup Assistant |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mbusertrampoline](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbusertrampoline%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbusertrampoline%3A%20&process=mbusertrampoline) |

## What it does

It sits inside the Setup Assistant app and is registered as a launchd daemon running as root; Apple's man page says it is not meant to be invoked directly. Its entitlements cover Apple Account access, iCloud services, recovery keys and FileVault recovery keys, which suggests it helps with account and recovery steps, but Apple does not describe which calls it handles.

**History.** The man page in macOS 27.3 is dated November 10, 2016. No source found says which macOS version first included the process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbusertrampoline"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbusertrampoline`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Setup Assistant steps that must act on the actual user account would probably fail. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 19, among them private user data (1), credentials and keys (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.mbusertrampoline`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.cdp.followup`, `com.apple.cdp.recovery`, `com.apple.cdp.recoverykey`, `com.apple.cdp.statemachine`, `com.apple.cdp.utility`, `com.apple.cdp.walrus`, `com.apple.private.AuthenticationServicesAgent.fileVaultRecoveryKeys`, `com.apple.private.AuthorizationServices`, `com.apple.private.iaaccounts`, `com.apple.private.mbuseragent`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.mbusertrampoline` (daemon): `/System/Library/LaunchDaemons/com.apple.mbusertrampoline.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mbusertrampoline

Seen it use too much CPU, or know what is missing here? [Open an issue about mbusertrampoline](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbusertrampoline%3A%20&process=mbusertrampoline) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbusertrampoline%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mbusertrampoline.md)
