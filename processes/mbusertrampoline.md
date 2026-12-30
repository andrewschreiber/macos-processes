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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/mbusertrampoline)

## Is mbusertrampoline a virus?

The genuine mbusertrampoline is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mbusertrampoline"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Setup Assistant.app/Contents/Resources/mbusertrampoline`.

## Can I disable mbusertrampoline?

- Setup Assistant steps that must act on the actual user account would probably fail. (inferred)

## What does mbusertrampoline do?

It sits inside the Setup Assistant app and is registered as a launchd daemon running as root; Apple's man page says it is not meant to be invoked directly. Its entitlements cover Apple Account access, iCloud services, recovery keys and FileVault recovery keys, which suggests it helps with account and recovery steps, but Apple does not describe which calls it handles.

**Starts.** On demand.

**Connected with.** Setup Assistant.

**History.** The man page in macOS 27.3 is dated November 10, 2016. No source found says which macOS version first included the process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 19, among them private user data (1), credentials and keys (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.mbusertrampoline`.

<details><summary>All 19 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.cdp.followup`
- `com.apple.cdp.recovery`
- `com.apple.cdp.recoverykey`
- `com.apple.cdp.statemachine`
- `com.apple.cdp.utility`
- `com.apple.cdp.walrus`
- `com.apple.private.AuthenticationServicesAgent.fileVaultRecoveryKeys`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.iaaccounts`
- `com.apple.private.mbuseragent`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.mbusertrampoline` (daemon): `/System/Library/LaunchDaemons/com.apple.mbusertrampoline.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about mbusertrampoline](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mbusertrampoline%3A%20&process=mbusertrampoline) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mbusertrampoline%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
