---
name: "httpd-wrapper"
summary: "Starts macOS's built-in Apache web server: it can load environment variables from a settings file, then replaces itself with httpd."
summary_basis: documented
path: "/usr/sbin/httpd-wrapper"
kind: daemon
launchd_labels: ["org.apache.httpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# httpd-wrapper

Starts macOS's built-in Apache web server: it can load environment variables from a settings file, then replaces itself with httpd.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/httpd-wrapper)

## Why it gets busy

- Each launch can run httpd several extra times to gather metrics (modules, document root, config syntax), limited to about once an hour in Apple's published source. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/httpd-wrapper.rb), documented)
- An Apache config syntax error can stop httpd from starting, and launchd keeps retrying because the job is kept alive. ([simplified.guide](https://www.simplified.guide/apache/macos-start-on-boot), reported)

**Normal or not?** Apple's published launchd job is disabled by default, so a running wrapper suggests that someone or some software turned Apache on. It should show only briefly; if it keeps coming back, httpd is probably failing to start.

## What you can do

- Run: sudo apachectl configtest. Correct any config errors until it prints Syntax OK. **Risk:** The test changes nothing, but config edits can change or break served sites, so keep a copy first. ([simplified.guide](https://www.simplified.guide/apache/macos-start-on-boot), reported)
- Read /var/log/apache2/httpd-wrapper.log for wrapper errors. **Risk:** None, read-only. The file may not exist if the wrapper never hit an error. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/httpd-wrapper.8), documented)
- Run: sudo launchctl print system/org.apache.httpd. It shows whether the job is loaded and its program. **Risk:** None, read-only. ([simplified.guide](https://www.simplified.guide/apache/macos-start-on-boot), reported)
- If you do not use the built-in Apache, run: sudo launchctl disable system/org.apache.httpd. A running copy may stay until the job is stopped or the Mac restarts. **Risk:** Sites and tools that rely on the built-in Apache stop working. ([tenable.com](https://www.tenable.com/audits/items/DISA_STIG_Apple_macOS_14_Sonoma_v2r4.audit:6e6d79e44af675e133aa588801092d7f), reported)

## Is httpd-wrapper a virus?

The genuine httpd-wrapper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/httpd-wrapper`.

## Can I disable httpd-wrapper?

- The built-in Apache does not start through its launchd job, so its sites are unavailable. (inferred)
- Without the wrapper, variables and -D options in /etc/apache2/env.plist may not reach Apache. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/httpd-wrapper.rb), inferred)

**Supported way to turn it off.** sudo launchctl disable system/org.apache.httpd

## What does httpd-wrapper do?

Variables it loads can be used in Apache's parameterized config files. In Apple's published source, a Ruby script, it loads them only if the WebDAV sharing config file exists, and it still starts httpd after logging an error.

**Starts.** Kept running by launchd.

**Connected with.** Built-in Apache web server, apachectl, Local websites served from this Mac.

**History.** Apple's published source is copyrighted 2012 to 2021, and the man page is dated September 20, 2016.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Network:** Apple's published source makes no direct connection; httpd handles web traffic. It logs usage metrics to the system log, and its comments say they go to Apple only if sending usage data is on.

## Files

- `/etc/apache2/env.plist`: Environment variables passed to Apache. ([source](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/httpd-wrapper.8))
- `/var/log/apache2/httpd-wrapper.log`: Wrapper errors. ([source](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/httpd-wrapper.8))
- `/var/db/.httpd-wrapper`: Marks the last metrics run, according to Apple's published source. ([source](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/httpd-wrapper.rb))
- `/System/Library/LaunchDaemons/org.apache.httpd.plist`: The wrapper's launchd job. ([source](https://blog.kobalab.net/entry/2024/01/26/221737))

## launchd jobs

- `org.apache.httpd` (daemon): `/System/Library/LaunchDaemons/org.apache.httpd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [httpd-wrapper.rb](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/httpd-wrapper.rb) (Apple open source on GitHub): Full source, with every metric, the hourly limit, and error handling. May differ from your macOS version.
2. [How to start Apache automatically on macOS boot](https://www.simplified.guide/apache/macos-start-on-boot) (simplified.guide): How to enable the job, test the config, and read the launchd state.
3. [org.apache.httpd.plist](https://raw.githubusercontent.com/apple-oss-distributions/apache/main/org.apache.httpd.plist) (Apple open source on GitHub): Apple's published launchd job, with its disabled default, arguments and environment variables.
4. [APPL-14-002008 - The macOS system must disable the built-in web server](https://www.tenable.com/audits/items/DISA_STIG_Apple_macOS_14_Sonoma_v2r4.audit:6e6d79e44af675e133aa588801092d7f) (Tenable): For admins: the DISA STIG rule requiring this job to be disabled on macOS 14.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about httpd-wrapper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=httpd-wrapper%3A%20&process=httpd-wrapper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22httpd-wrapper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
