---
name: "ocspd"
summary: "Fetches and caches certificate revocation lists (CRLs) and OCSP responses, which macOS uses to check for revoked certificates."
summary_basis: documented
path: "/usr/sbin/ocspd"
kind: daemon
launchd_labels: ["com.apple.ocspd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ocspd

Fetches and caches certificate revocation lists (CRLs) and OCSP responses, which macOS uses to check for revoked certificates.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Certificate verification, Certificate revocation checks (OCSP and CRL) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ocspd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ocspd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ocspd%3A%20&process=ocspd) |

## What it does

Security.framework asks ocspd for this data while it verifies a certificate. ocspd runs as root from the launchd job com.apple.ocspd, and its man page says it is not meant to be run directly.

**History.** Introduced in Mac OS X 10.4 (Tiger), according to its man page. Security Update 2006-007 made it use the system proxy settings, according to CERT/CC.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ocspd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/ocspd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Software that relies on ocspd through Security.framework would probably get no new or cached revocation data, so revoked certificates could go unnoticed or checks could fail. (inferred)

## Why it gets busy

- Security.framework needs a CRL or OCSP response that is not cached or no longer valid, so ocspd downloads it. ([documented](https://keith.github.io/xcode-man-pages/ocspd.1.html))
- Repeated CRL downloads used a lot of bandwidth on OS X Mavericks in 2013; the author suggested a very short CRL lifespan or an app requesting refreshes. ([reported](https://itnerd.blog/2013/12/12/os-x-mavericks-bug-consumes-a-lot-of-bandwidth/))
- A 2014 mailing list post says one analysis found ocspd downloading full CRLs again without checking for changes. ([reported](https://sourceforge.net/p/openca/mailman/message/33041361/))

**Normal or not?** Per the man page, it downloads when the cache has no valid entry, and later requests should use the cache until that entry expires.

## What you can do

- For repeated CRL downloads on OS X Mavericks, one user set CRL to Off and OCSP to Best Attempt in Keychain Access preferences, Certificates tab. Not confirmed for current macOS. **Risk:** Turns off CRL checks, so a revoked certificate listed only in a CRL may be accepted. The author calls it a workaround, not a fix. ([reported](https://itnerd.blog/2013/12/12/os-x-mavericks-bug-consumes-a-lot-of-bandwidth/))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.ocspd`.
- **Network:** Downloads CRLs and OCSP responses. Apple lists certificate validation hosts, including ocsp.apple.com and crl.apple.com on TCP port 80, but does not say which process contacts them.

## Files

- `/private/var/db/crls/crlcache.db`: CRL cache, per the man page dated 2005. ([source](https://keith.github.io/xcode-man-pages/ocspd.1.html))
- `/private/var/db/crls/ocspcache.db`: OCSP response cache, per the man page dated 2005. ([source](https://keith.github.io/xcode-man-pages/ocspd.1.html))

## launchd jobs

- `com.apple.ocspd` (daemon): `/System/Library/LaunchDaemons/com.apple.ocspd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CERT/CC Vulnerability Note VU\#811384](https://kb.cert.org/vuls/id/811384) (kb.cert.org): Covers CVE-2006-4409, an old revocation checking flaw Apple fixed in ocspd.
2. [OS X Mavericks Bug Consumes A Lot Of Bandwidth \[UPDATED x2\]](https://itnerd.blog/2013/12/12/os-x-mavericks-bug-consumes-a-lot-of-bandwidth/) (itnerd.blog, 2013-12-12): First-hand account of heavy ocspd downloads, with possible causes and a workaround.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss ocspd

Seen it use too much CPU, or know what is missing here? [Open an issue about ocspd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ocspd%3A%20&process=ocspd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ocspd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ocspd.md)
