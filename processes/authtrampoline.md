---
name: "authtrampoline"
summary: "Starts programs as root for an app or script after authorization, reportedly including AppleScript commands run \"with administrator privileges\"."
summary_basis: reported
path: "/System/Library/Frameworks/Security.framework/authtrampoline"
kind: daemon
launchd_labels: ["com.apple.security.authtrampoline"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# authtrampoline

Starts programs as root for an app or script after authorization, reportedly including AppleScript commands run "with administrator privileges".

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/authtrampoline)

## Normal or not?

Developers report that it runs as a root launchd daemon with parent process 1, and is the responsible process for commands started through osascript with administrator privileges.

## What you can do

- For developers: if a root osascript command fails with "Operation not permitted" on a removable disk, run the helper as the user and open the raw disk with Apple's authopen tool. **Risk:** Needs a code change and still asks for a password. Writing to the wrong raw device destroys data. ([github.com](https://github.com/pcavadas/tmp-nam/pull/13), reported)
- For developers: check the unified log for tccd refusals naming authtrampoline, which show that privacy permissions, not root rights, blocked the command. **Risk:** None, only reads logs. ([github.com](https://github.com/pcavadas/tmp-nam/pull/13), reported)

## Is authtrampoline a virus?

The genuine authtrampoline is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.authtrampoline"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/authtrampoline`.

## Can I disable authtrampoline?

- Requests to start a root process through this service return an error, with no fallback to the older helper in Apple's source. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/libsecurity_authorization/lib/trampolineClient.cpp), documented)
- AppleScript commands using "with administrator privileges" would probably fail, based on developer reports. ([github.com](https://github.com/qwts/managed-machine/pull/208), inferred)

## What does authtrampoline do?

Apple's Security source code shows an internal function asking the com.apple.security.authtrampoline service to create a process. Detection rules that name /usr/libexec/security\_authtrampoline, the separate older helper run directly for the public, deprecated AuthorizationExecuteWithPrivileges call, may not match this process.

**Starts.** On demand.

**Connected with.** AppleScript and osascript commands run "with administrator privileges", Administrator password prompts from apps and scripts that use this route.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1, among them security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.authtrampoline`.

<details><summary>All 1 entitlement</summary>

**Security controls**

- `com.apple.private.amfi.version-restriction`

</details>

## launchd jobs

- `com.apple.security.authtrampoline` (daemon): `/System/Library/LaunchDaemons/com.apple.security.authtrampoline.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [fix(sdcard): write macOS cards through authopen](https://github.com/pcavadas/tmp-nam/pull/13) (GitHub, 2026-10-05): Log evidence of refused removable disk access, and a fix tested on macOS 12.7.6 and 26.7.1.
2. [fix(elevate): run approved plans via caller-tree sudo handoff for macOS App Management TCC](https://github.com/qwts/managed-machine/pull/208) (GitHub, 2026-10-14): Why root commands started this way can be denied changes to apps in the Applications folder.
3. [trampolineClient.cpp](https://github.com/apple-oss-distributions/Security/blob/main/OSX/libsecurity_authorization/lib/trampolineClient.cpp) (GitHub (Apple open source)): Apple's client code for both this daemon and the older helper.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about authtrampoline](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=authtrampoline%3A%20&process=authtrampoline) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22authtrampoline%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
