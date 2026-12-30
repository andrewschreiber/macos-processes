---
name: "pfctl"
summary: "Command-line tool that controls the macOS packet filter (PF): loads firewall and address translation rules, toggles PF, shows status."
summary_basis: documented
path: "/sbin/pfctl"
kind: daemon
launchd_labels: ["com.apple.pfctl"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pfctl

Command-line tool that controls the macOS packet filter (PF): loads firewall and address translation rules, toggles PF, shows status.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | Packet filter (PF) firewall rules, Network address translation (NAT), Internet Sharing, AirDrop, Application Firewall |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about pfctl](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pfctl%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pfctl%3A%20&process=pfctl) |

## What it does

PF itself does the filtering; administrators also use pfctl to manage named rule groups called anchors. Apple says macOS system services use PF internally, and that it is an advanced feature for users and site admins, not an API for shipping software.

**History.** PF arrived in OS X 10.7 Lion, which deprecated the older IPFW firewall; OS X 10.10 removed IPFW.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.pfctl"' PID && echo "signed by Apple"
```

Apple's file is at `/sbin/pfctl`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- PF rules cannot be loaded, changed or inspected from the command line. (inferred)
- Without the com.apple.pfctl job, custom rules in /etc/pf.conf would probably not load at startup. ([inferred](https://manjusri.ucsc.edu/2015/03/10/PF-on-Mac-OS-X))

## Why it gets busy

**Normal or not?** Apple's launchd job, com.apple.pfctl, runs it once as root at boot. Later runs mean an administrator, a script or other software called it.

## What you can do

- If custom rules stop working after a macOS update, check /etc/pf.conf for your rdr-anchor and load anchor lines, and add them back if the update restored Apple's stock file. **Risk:** PF rules can conflict with other software. A later update may replace the file again. ([reported](https://github.com/prvious/pv/issues/304))
- If iCloud Private Relay became unavailable after you ran pfctl -E, release that reference with pfctl -X and its token, listed by pfctl -s References. **Risk:** If no other reference remains, PF turns off and custom rules stop filtering. Releasing another program's token can break that program. ([inferred](https://developer.apple.com/forums/thread/837608), not rechecked)
- Load your rules into a named anchor with pfctl -a instead of replacing the main ruleset with pfctl -f. **Risk:** Anchor rules have no effect unless the main ruleset refers to that anchor. ([inferred](https://developer.apple.com/forums/thread/776914), not rechecked)

## What it can reach

- **Entitlements:** none.

## Files

- `/etc/pf.conf`: Main PF ruleset, loaded at startup. ([source](https://manjusri.ucsc.edu/2015/03/10/PF-on-Mac-OS-X))
- `/etc/pf.anchors/com.apple`: Rule groups for Apple components. ([source](https://manjusri.ucsc.edu/2015/03/10/PF-on-Mac-OS-X))
- `/dev/pf`: Packet filter character device, not a stored data file. ([source](https://developer.apple.com/documentation/technotes/tn3165-packet-filter-is-not-api.md))
- `/System/Library/LaunchDaemons/com.apple.pfctl.plist`: Apple's launchd configuration for PF. ([source](https://manjusri.ucsc.edu/2015/03/10/PF-on-Mac-OS-X))

## launchd jobs

- `com.apple.pfctl` (daemon): `/System/Library/LaunchDaemons/com.apple.pfctl.plist`

## Security history

We found no Apple security entry that names it. There may be one.

- MITRE ATT&CK [T1686](https://attack.mitre.org/techniques/T1686) (abused): Detection of PF firewall rule modifications via pfctl, socketfilterfw, or defaults write to com.apple.alf.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [PV issue 304: macOS update removes the PF anchor reference from pf.conf](https://github.com/prvious/pv/issues/304) (github.com, 2026-07-29): Traces lost redirect rules to macOS 26.5.2 replacing /etc/pf.conf.
2. [Packet filter and iCloud private relay conflict](https://developer.apple.com/forums/thread/837608) (developer.apple.com, 2026-07): Reports that enabling PF makes Private Relay unavailable on a macOS 27 beta. Apple's reply offers no fix.
3. [PF rules issue on MacOS 15](https://developer.apple.com/forums/thread/776914) (developer.apple.com, 2025-03): Test where a block all rule stopped traffic on macOS 14 but not on 15. No fix.
4. [TN3165: Packet Filter is not API](https://developer.apple.com/documentation/technotes/tn3165-packet-filter-is-not-api.md) (developer.apple.com, 2024-02-27): Apple on why products should not depend on PF, with supported replacements and features to test.
5. [PF on Mac OS X](https://manjusri.ucsc.edu/2015/03/10/PF-on-Mac-OS-X) (manjusri.ucsc.edu, 2015-03-10): Covers enable references, tokens, Apple's anchors and the Application Firewall link. Old, so check details.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss pfctl

Seen it use too much CPU, or know what is missing here? [Open an issue about pfctl](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pfctl%3A%20&process=pfctl) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pfctl%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pfctl.md)
