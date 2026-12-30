---
name: "AuthBrokerAgent"
summary: "Manages user names and passwords for HTTP and HTTPS proxies, so apps using Apple's networking code can sign in."
summary_basis: documented
path: "/System/Library/Frameworks/CFNetwork.framework/Versions/A/Support/AuthBrokerAgent"
kind: agent
launchd_labels: ["com.apple.cfnetwork.AuthBrokerAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AuthBrokerAgent

Manages user names and passwords for HTTP and HTTPS proxies, so apps using Apple's networking code can sign in.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Network proxy settings, Proxy sign-in prompts, Proxy passwords saved in the keychain, Safari and other apps behind a proxy that requires a password |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AuthBrokerAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthBrokerAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthBrokerAgent%3A%20&process=AuthBrokerAgent) |

## What it does

Apple's man page calls it the proxy credential daemon, with no configuration options, and says not to run it manually. It runs as a launchd agent for the logged-in user, and logs posted by a developer show it prompting the user, or returning no credential after the prompt was dismissed.

**History.** A November 2011 WebKit bug describes it as part of CFNetwork in Mac OS X Lion (10.7); WebKit's web process began using it that month.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cfnetwork.AuthBrokerAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CFNetwork.framework/Versions/A/Support/AuthBrokerAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably apps that rely on it cannot get saved proxy credentials, so connections through a proxy that requires a password can fail. (inferred)
- When WebKit did not use the agent, users with a proxy saw a number of confusing dialogs and sheets, according to a 2011 WebKit bug. ([reported](https://bugs.webkit.org/show_bug.cgi?id=71964))

**Supported way to turn it off.** System Settings \> Network \> (network service) \> Details \> Proxies: turn off the proxy options. This stops proxy use for that service, not the agent.

## Why it gets busy

- A proxy is in use and one app keeps triggering the agent. In an old Apple Community thread, a user tied high CPU use to Reeder and later to one message in Mail. ([reported](https://web.archive.org/web/20261116233003/https://discussions.apple.com/thread/3458072), not rechecked)

## What you can do

- If you no longer need a proxy, turn it off in System Settings \> Network \> your network service \> Details \> Proxies. An Apple Community reply says the process is only associated with proxies. **Risk:** Web access and other traffic can fail if the network requires the proxy. On a managed Mac, a profile may set it. ([reported](https://web.archive.org/web/20261116233003/https://discussions.apple.com/thread/3458072), not rechecked)
- If the proxy needs a sign-in, turn on "Proxy server requires password" in the same panel and enter the current user name and password. **Risk:** A wrong or outdated password can cause failed sign-ins, which may lock a company account. ([documented](https://support.apple.com/guide/mac-help/mchlp2591/mac))
- If CPU use is high, quit the app that triggers it. In one report, quitting Mail stopped the activity, and deleting one message ended the problem. **Risk:** Unsaved work can be lost, and a deleted message may not be recoverable. ([reported](https://web.archive.org/web/20261116233003/https://discussions.apple.com/thread/3458072), not rechecked)

## What it can reach

- **Entitlements:** 6, among them credentials and keys (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.cfnetwork.AuthBrokerAgent`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.opensensitiveurl`

</details>

## Management profile keys

- `com.apple.proxy.http.global: ProxyUsername, ProxyPassword`: Part of the global HTTP proxy payload. Apple's example profile sets the proxy user name and password with these keys, which do not configure the agent directly. ([source](https://developer.apple.com/documentation/devicemanagement/globalhttpproxy.md))

## launchd jobs

- `com.apple.cfnetwork.AuthBrokerAgent` (agent): `/System/Library/LaunchAgents/com.apple.cfnetwork.AuthBrokerAgent.plist`

## Security history

- [CVE-2016-7579](https://support.apple.com/HT207275), fixed in macOS Sierra 10.12.1: An attacker in a privileged network position may be able to leak sensitive user information. Apple describes a phishing issue in the handling of proxy credentials. Apple names the component CFNetwork Proxies, not this process.
- [CVE-2016-4642](https://support.apple.com/HT206903), fixed in OS X El Capitan 10.11.6: An application may unknowingly send a password unencrypted over the network. Proxy authentication wrongly reported that HTTP proxies received credentials securely. Apple names the component CFNetwork Proxies, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AuthBrokerAgent State Reset on SetupAssistant Conclusion](https://developer.apple.com/forums/thread/828859) (Apple Developer Forums, 2026): Logs show why proxy prompts stay suppressed after Setup Assistant until a restart; macOS version not stated.
2. [WebProcess doesn't use AuthBrokerAgent for proxy credentials](https://bugs.webkit.org/show_bug.cgi?id=71964) (WebKit Bugzilla, 2011-11-09): A WebKit engineer explains the agent's role and the dialogs seen when WebKit did not use it.
3. [AuthBrokerAgent](https://web.archive.org/web/20261116233003/https://discussions.apple.com/thread/3458072) (Apple Community, archived copy): A user traces high CPU use to Reeder, then to one message in Mail.
4. [AuthBrokerAgent constant pop ups in Big Sur](https://community.jamf.com/general-discussions-2/authbrokeragent-constant-pop-ups-in-big-sur-22960) (Jamf Nation): Admins describe proxy password prompts that return even after choosing Always Allow.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss AuthBrokerAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AuthBrokerAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AuthBrokerAgent%3A%20&process=AuthBrokerAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AuthBrokerAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/authbrokeragent.md)
