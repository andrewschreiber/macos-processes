---
name: "CGPDFService"
summary: "Core Graphics helper that handles PDF work for other processes, such as extracting PDF text for Spotlight's indexing workers."
summary_basis: reported
path: "/System/Library/Frameworks/CoreGraphics.framework/Versions/A/XPCServices/CGPDFService.xpc/Contents/MacOS/CGPDFService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CGPDFService

Core Graphics helper that handles PDF work for other processes, such as extracting PDF text for Spotlight's indexing workers.

macOS 14, 15, 26, 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/cgpdfservice)

## Why is CGPDFService using so much CPU?

- Spotlight is indexing newly created or saved PDFs. ([eclecticlight.co](https://eclecticlight.co/2024/02/07/why-is-my-mac-working-so-hard-after-startup-whats-cgpdfservice/), reported)
- Spotlight does index housekeeping after startup and login. Several copies can run under high load for many minutes. ([eclecticlight.co](https://eclecticlight.co/2024/02/07/why-is-my-mac-working-so-hard-after-startup-whats-cgpdfservice/), reported)
- One or a few PDFs repeatedly cause it trouble. ([mjtsai.com](https://mjtsai.com/blog/2024/02/07/cgpdfservice/), reported)

**Normal or not?** Several copies next to mdworker and mds\_stores after startup, or after PDFs are saved, fit reported Spotlight indexing. Sandbox errors about reading global preference files were also logged at startup on macOS 14.

## What you can do

- If only a few PDFs cause the load, move them to one folder and add it to the Spotlight Privacy list. **Risk:** Spotlight no longer finds anything in that folder, and finding the PDF at fault can be slow. ([mjtsai.com](https://mjtsai.com/blog/2024/02/07/cgpdfservice/), reported)
- Remove PDF Documents from Search results in Siri & Spotlight settings. **Risk:** PDFs no longer appear in Spotlight results. ([eclecticlight.co](https://eclecticlight.co/2024/02/07/why-is-my-mac-working-so-hard-after-startup-whats-cgpdfservice/), reported)
- Add your PDF library's folder or volume to the Spotlight Privacy list. **Risk:** Spotlight no longer finds any file there, not only PDFs. ([eclecticlight.co](https://eclecticlight.co/2024/02/07/why-is-my-mac-working-so-hard-after-startup-whats-cgpdfservice/), reported)

## Is CGPDFService a virus?

The genuine CGPDFService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CoreGraphics.CGPDFService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreGraphics.framework/Versions/A/XPCServices/CGPDFService.xpc/Contents/MacOS/CGPDFService`.

## Can I disable CGPDFService?

- Spotlight would probably not index text inside new or changed PDFs. (inferred)

**Supported way to turn it off.** No switch for the process itself is known. For its Spotlight work, turn off PDF Documents in System Settings \> Siri & Spotlight (macOS 14; later versions may differ in name and place).

## What does CGPDFService do?

This small XPC service starts when another process connects to it; Howard Oakley of The Eclectic Light Company saw mdworker and mdworker\_shared do so when a PDF is created or saved. He found that it can extract a PDF's text layer, but not text that exists only as an image.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Spotlight search, PDF files.

**History.** It first appeared in macOS 14 Sonoma, according to The Eclectic Light Company; Apple did not explain why.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.security.message-filter`

</details>

## Security history

- [CVE-2026-112611](https://support.apple.com/en-us/149522), fixed in macOS Tahoe 26.7.2: Processing a maliciously crafted PDF file may lead to memory corruption. Apple names the component CoreGraphics, not this process.
- [CVE-2026-112610](https://support.apple.com/en-us/149522), fixed in macOS Tahoe 26.7.2: Processing a maliciously crafted PDF file may lead to memory corruption. Apple names the component CoreGraphics, not this process.

## Discussion elsewhere

1. [Why is my Mac working so hard after startup? What's CGPDFService?](https://eclecticlight.co/2024/02/07/why-is-my-mac-working-so-hard-after-startup-whats-cgpdfservice/) (The Eclectic Light Company, 2024-02-07): Follows the process through the log and shows how it works with Spotlight, with ways to reduce the load.
2. [CGPDFService](https://mjtsai.com/blog/2024/02/07/cgpdfservice/) (Michael Tsai, 2024-02-07): Short summary, with comments on how hard it is to find the PDF at fault.
3. [Since updating MacBook Air to Sonoma I had multiple processes called 'CGPDFService'](https://web.archive.org/web/20261116234305/https://discussions.apple.com/thread/255190277) (Apple Community, archived copy): User reports of many copies after the update to macOS 14.
4. [CGPDFService high CPU usage on macOS Tahoe](https://web.archive.org/web/20261119175557/https://discussions.apple.com/thread/256227109) (Apple Community, archived copy): A report of high CPU use on macOS 26.
5. [CGPDFService problem, sky high memory pressure and usage](https://web.archive.org/web/20261117004106/https://discussions.apple.com/thread/255441609) (Apple Community, archived copy): User reports of very high memory use.

## What is missing

Result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CGPDFService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CGPDFService%3A%20&process=CGPDFService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CGPDFService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
