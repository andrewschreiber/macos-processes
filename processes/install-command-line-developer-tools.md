---
name: "Install Command Line Developer Tools"
summary: "Shows the dialog that offers to download and install Apple's Command Line Tools for Xcode, for example after xcode-select --install."
summary_basis: reported
path: "/System/Library/CoreServices/Install Command Line Developer Tools.app/Contents/MacOS/Install Command Line Developer Tools"
kind: agent
launchd_labels: ["com.apple.dt.CommandLineTools.installondemand"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Install Command Line Developer Tools

Shows the dialog that offers to download and install Apple's Command Line Tools for Xcode, for example after xcode-select --install.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/install-command-line-developer-tools)

## Why it gets busy

- Someone ran xcode-select --install. ([developer.apple.com](https://developer.apple.com/documentation/xcode/installing-the-command-line-tools.md), documented)
- A developer command such as git ran without the tools. ([developer.apple.com](https://developer.apple.com/documentation/xcode/installing-the-command-line-tools.md), documented)
- An app, build script or package calls python, which macOS no longer includes, even if the tools are installed. ([developer.apple.com](https://developer.apple.com/forums/thread/704099), reported)
- Probably also active while the tools download and install. (inferred)

**Normal or not?** Expected after xcode-select --install, or when a developer command runs without the tools. If it returns after installation, a program may be calling a missing command; users report this with python.

## What you can do

- If the message says it failed to locate python, make the script or tool call python3, or install your own Python. **Risk:** The old python was Python 2. Apple's built-in copies are deprecated, so installing your own is usually best. ([developer.apple.com](https://developer.apple.com/forums/thread/704099), documented)
- If full Xcode is installed and the prompt keeps returning, run xcodebuild -runFirstLaunch in Terminal. Several users in the thread say this worked. **Risk:** Runs an install step, per one user's output. User-reported, not advice from Apple in the thread. ([developer.apple.com](https://developer.apple.com/forums/thread/704099), reported)
- If the dialog does not finish the job, install the Command Line Tools package from Apple's More Downloads page. **Risk:** Needs an Apple Account and a version that suits your macOS. Only one version can be installed at a time. ([developer.apple.com](https://developer.apple.com/documentation/xcode/installing-the-command-line-tools.md), documented)

## Is Install Command Line Developer Tools a virus?

The genuine Install Command Line Developer Tools is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.dt.CommandLineTools.installondemand"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Install Command Line Developer Tools.app/Contents/MacOS/Install Command Line Developer Tools`.

## Can I disable Install Command Line Developer Tools?

- Probably the install dialog would not appear when requested or needed. Apple's separate package download would remain another way to install the tools. (inferred)

## What does Install Command Line Developer Tools do?

Apple documents that the dialog appears after xcode-select --install. On a fresh macOS install, it also appears when a developer command such as git is run without the tools. The user clicks Install and accepts a license agreement. An admin's script on Apple's developer forum identifies this process as the owner of that license window. Its launchd job is an agent that runs as the logged-in user.

**Starts.** On demand.

**Connected with.** Command Line Tools for Xcode, xcode-select --install in Terminal, Developer commands such as git when the tools are missing, Xcode.

**History.** Apple says macOS 10.9 and later include wrapper commands in /usr/bin and support xcode-select --install. No source found says when this app first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.dt.CommandLineTools.installondemand`.
- **Network:** Probably uses Apple's Software Update service to find and download the tools, inferred from its link to the SoftwareUpdate framework.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.AuthorizationServices`

</details>

## Files

- `/Library/Developer/CommandLineTools`: Where the Command Line Tools package is installed. ([source](https://developer.apple.com/documentation/xcode/installing-the-command-line-tools.md))
- `/tmp/.com.apple.dt.CommandLineTools.installondemand.in-progress`: Marker file that admin scripts create so softwareupdate lists the Command Line Tools; it can mean a scripted install. Reported by a user, not documented by Apple. ([source](https://developer.apple.com/forums/thread/698954))

## launchd jobs

- `com.apple.dt.CommandLineTools.installondemand` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.dt.CommandLineTools.installondemand.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Installing the command-line tools](https://developer.apple.com/documentation/xcode/installing-the-command-line-tools.md) (Apple Developer Documentation, 2026): Apple's full guide to installing, checking, updating and removing the tools, and stopping later update offers.
2. [prompt keeps popping up asking me to install the command line developer tools](https://developer.apple.com/forums/thread/704099) (Apple Developer Forums, 2022-04): Apple engineer explains the python cause, and users compare fixes for a recurring prompt.
3. [Automate the Install of Xcode Command Line Tools](https://developer.apple.com/forums/thread/698954) (Apple Developer Forums, 2022-01): For image builders: why scripting the dialog fails on first run, and a softwareupdate script that avoids it.
4. [Technical Note TN2339: Building from the Command Line with Xcode FAQ](https://developer.apple.com/library/archive/technotes/tn2339/_index.html) (Apple Developer Documentation Archive): Explains the /usr/bin wrapper commands and how they map to tools inside Xcode.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about Install Command Line Developer Tools](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Install%20Command%20Line%20Developer%20Tools%3A%20&process=Install%20Command%20Line%20Developer%20Tools) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Install%20Command%20Line%20Developer%20Tools%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
