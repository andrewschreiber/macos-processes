---
name: "ssh-agent"
summary: "Holds your SSH private keys so ssh can log in to other machines without asking for the passphrase each time."
summary_basis: documented
path: "/usr/bin/ssh-agent"
kind: agent
launchd_labels: ["com.openssh.ssh-agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ssh-agent

Holds your SSH private keys so ssh can log in to other machines without asking for the passphrase each time.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | ssh in Terminal, Git over SSH, ssh-add, SSH agent forwarding, SSH key passphrases saved in the keychain |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about ssh-agent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ssh-agent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ssh-agent%3A%20&process=ssh-agent) |

## What it does

Programs find this OpenSSH agent through SSH\_AUTH\_SOCK; macOS runs it as the per-user launchd agent com.openssh.ssh-agent. Scripts and apps can start extra copies with their own sockets.

**History.** macOS 10.12.2 stopped loading keys automatically, to match upstream OpenSSH. OpenSSH 10.1 moved the default sockets from /tmp to ~/.ssh/agent.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ssh-agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/bin/ssh-agent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- ssh cannot use the agent's keys, so it may ask for a passphrase again. (inferred)
- Agent forwarding fails, so remote hosts cannot use your local keys. (inferred)
- Shells and apps holding an old socket path get "Connection refused" after the agent restarts on a new socket. ([reported](https://github.com/antimatter-studios/trove/pull/91))

## Why it gets busy

- A March 2024 bug report describes ssh-agent from OpenSSH 9.6p1 spinning at 100% CPU in its cleanup handler on macOS 13.3; we could not confirm the outcome. ([reported](https://thr3ads.net/3861953), not rechecked)

## What you can do

- If keys are missing after a reboot, add "AddKeysToAgent yes" and "UseKeychain yes" to ~/.ssh/config. **Risk:** Stores the passphrase in your keychain. Other OpenSSH builds may reject UseKeychain without "IgnoreUnknown UseKeychain". ([documented](https://developer.apple.com/library/archive/technotes/tn2449/_index.html))
- If ssh-add rejects --apple-use-keychain, run /usr/bin/ssh-add --apple-use-keychain, followed by the key path. **Risk:** Stores the passphrase in your keychain. Before macOS 12 the option was -K. ([reported](https://docs.github.com/en/authentication/troubleshooting-ssh/error-ssh-add-illegal-option----apple-use-keychain))
- If a tool cannot reach the agent, compare its SSH\_AUTH\_SOCK with "launchctl getenv SSH\_AUTH\_SOCK". Update tools that hard-code /private/tmp, because macOS 27 was seen using /var/run. **Risk:** Reading changes nothing, but a tool pointed at a new socket can use every key in that agent. ([reported](https://github.com/cheapsteak/tbd/pull/1350))
- If SSH or key forwarding fails after moving to macOS 26, check whether ~/.ssh/agent is a file. The agent expects a folder. One user fixed it by renaming the file. **Risk:** Tools that use the old file will stop finding it. Rename it, do not delete it. ([reported](https://web.archive.org/web/20261114031537/https://discussions.apple.com/thread/256252831), not rechecked)

## What it can reach

- **Entitlements:** none.
- **Listening sockets:** `Listeners`.
- **Network:** It listens on a local Unix-domain socket; with agent forwarding, ssh carries requests from a remote host to it.

## Files

- `/System/Library/LaunchAgents/com.openssh.ssh-agent.plist`: The launchd job for the built-in agent. ([source](https://github.com/indygreg/yubikey-ssh-agent))
- `~/.ssh/agent/`: Default socket folder since OpenSSH 10.1; -T puts the socket back in /tmp. ([source](https://www.openssh.org/txt/release-10.1))
- `/var/run/com.apple.launchd.*/Listeners`: Login session's agent socket, as seen on macOS 27.0.1; older reports show it under /private/tmp. ([source](https://github.com/cheapsteak/tbd/pull/1350))
- `~/.ssh/config`: Holds the AddKeysToAgent and UseKeychain options for ssh. ([source](https://developer.apple.com/library/archive/technotes/tn2449/_index.html))

## launchd jobs

- `com.openssh.ssh-agent` (agent): `/System/Library/LaunchAgents/com.openssh.ssh-agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

- MITRE ATT&CK [T1563.001](https://attack.mitre.org/techniques/T1563/001/) (targeted): This may occur through compromising the SSH agent itself or by having access to the agent's socket.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix: find the SSH agent socket where macOS 27 keeps it, by asking launchd first](https://github.com/cheapsteak/tbd/pull/1350) (GitHub, 2026-11-02): Shows the macOS 27.0.1 socket location and a way for tools to find it.
2. [fix(ssh-agent): find the live agent when SSH\_AUTH\_SOCK has gone stale](https://github.com/antimatter-studios/trove/pull/91) (GitHub, 2026-09-06): Explains why long-running shells and apps lose the agent after a restart.
3. [macOS bundled OpenSSH 8.6p1 seems don't support FIDO keys](https://developer.apple.com/forums/thread/698683) (Apple Developer Forums, 2022-01): Debug output for failed security key signing, an Apple engineer's reply, and user workarounds.
4. [I gave the MacBook Pro a try](https://ounapuu.ee/posts/2026/03/04/apfel/) (ounapuu.ee, 2026-03-04): One user's account of SSH logins hanging after the macOS 26.3 upgrade, with a partial workaround.
5. [TN2449: OpenSSH updates in macOS 10.12.2](https://developer.apple.com/library/archive/technotes/tn2449/_index.html) (Apple Developer): Apple's explanation of why keys no longer load automatically, with config examples.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss ssh-agent

Seen it use too much CPU, or know what is missing here? [Open an issue about ssh-agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ssh-agent%3A%20&process=ssh-agent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ssh-agent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ssh-agent.md)
