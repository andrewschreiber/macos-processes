---
name: "trustevaluationagent"
summary: "Checks for other processes whether certificates are trusted, including for Apple's OpenSSL and LibreSSL builds, used by the system curl."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/TrustEvaluationAgent.framework/Resources/trustevaluationagent"
kind: daemon and agent
launchd_labels: ["com.apple.TrustEvaluationAgent","com.apple.TrustEvaluationAgent.system"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# trustevaluationagent

Checks for other processes whether certificates are trusted, including for Apple's OpenSSL and LibreSSL builds, used by the system curl.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, \_trustevaluationagent |
| Starts | On demand |
| Connected with | System curl (/usr/bin/curl), Apple's Git over HTTPS, Certificate trust settings in Keychain Access, Homebrew sandboxed downloads |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about trustevaluationagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22trustevaluationagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=trustevaluationagent%3A%20&process=trustevaluationagent) |

## What it does

It runs as an agent for the logged-in user and as a daemon under the account \_trustevaluationagent, separate from trustd. Published tests show the system curl asks it to check a certificate against the macOS trust store only after /etc/ssl/cert.pem fails.

**History.** Curl's author described it as part of Apple's modified OpenSSL in November 2011, and reports from late 2026 show curl built with Apple's LibreSSL still using it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.trustevaluationagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/TrustEvaluationAgent.framework/Resources/trustevaluationagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- If a sandbox blocks it, the system curl fails with error 60 on sites whose root is not in /etc/ssl/cert.pem. ([reported](https://github.com/NicL9923/agent-interface/issues/516))
- If a sandbox blocks it, Git clones fail from servers whose certificate authority is trusted only in the keychain. ([reported](https://github.com/Homebrew/brew/pull/24120))

## Why it gets busy

- A command-line tool using Apple's LibreSSL meets a certificate whose root is not in /etc/ssl/cert.pem. ([reported](https://github.com/NodeSpy/conductor/pull/221))
- A trust evaluation may fetch certificates. ([reported](https://github.com/Homebrew/brew/pull/24120))

## What you can do

- If curl fails with "unable to get local issuer certificate" only inside a sandbox, check the sandbox log for a denied mach-lookup of com.apple.TrustEvaluationAgent. Developers fixed this by allowing it in their sandbox profile. **Risk:** Sandboxed tools can reach one more system service; the cited page does not discuss the security effect. ([reported](https://github.com/May-Agent/heel/pull/167))
- To keep the service blocked, give sandboxed tools a read-only export of Apple's system root certificates. **Risk:** Probably omits certificate authorities you added only to a keychain, and the export must be kept current. ([reported](https://github.com/NicL9923/agent-interface/issues/516))
- To make Apple's curl skip this service, set OPENSSL\_X509\_TEA\_DISABLE=1 for that one command. **Risk:** Sites that verify only through the macOS trust store will probably fail. The variable was described in 2011, so test it on your macOS version. ([reported](https://daniel.haxx.se/blog/2011/11/05/))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.TrustEvaluationAgent`.
- **Network:** A Homebrew change notes that trust evaluation can fetch certificates, so Homebrew allows it only when network access is permitted. No source found lists the servers contacted.

## launchd jobs

- `com.apple.TrustEvaluationAgent` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.TrustEvaluationAgent.plist`
- `com.apple.TrustEvaluationAgent.system` (daemon): `/System/Library/LaunchDaemons/com.apple.TrustEvaluationAgent.system.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [sandbox: an agent on macOS reaches the system trust store (TrustEvaluationAgent)](https://github.com/NodeSpy/conductor/pull/221) (GitHub, 2026-11-05): Denied lookup, curl error, and before and after tests on macOS 27.2.
2. [sandbox: allow Keychain trust evaluation on macOS](https://github.com/Homebrew/brew/pull/24120) (GitHub, 2026-09-29): Why Homebrew's sandbox broke Git clones with keychain-only CAs, and the merged fix.
3. [Apple OpenSSL Verification Surprises](https://hynek.me/articles/apple-openssl-verification-surprises/) (hynek.me, 2014-03-03): How the fallback can overrule an app's own certificate checks, including pinning.
4. [Mac sandbox: HTTPS to sites whose root CA isn't in /etc/ssl/cert.pem fails with curl error 60](https://github.com/NicL9923/agent-interface/issues/516) (GitHub, 2026-11-29): The privacy argument against allowing the service in a sandbox, and another fix.
5. [fix(macos): allow the trust evaluation agent in the sandbox profile](https://github.com/May-Agent/heel/pull/167) (GitHub, 2026-11-03): The exact sandbox log line to search for.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss trustevaluationagent

Seen it use too much CPU, or know what is missing here? [Open an issue about trustevaluationagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=trustevaluationagent%3A%20&process=trustevaluationagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22trustevaluationagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/trustevaluationagent.md)
