---
name: "aned"
summary: "System daemon that gives apps access to the Apple Neural Engine and has models compiled, signed and cached for it."
summary_basis: reported
path: "/usr/libexec/aned"
kind: daemon
launchd_labels: ["com.apple.aned"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# aned

System daemon that gives apps access to the Apple Neural Engine and has models compiled, signed and cached for it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apple Neural Engine, Apps that run Core ML models, Apps that run Core AI models |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about aned](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22aned%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=aned%3A%20&process=aned) |

## What it does

Third-party researchers say clients without the right entitlement send their requests to aned, which is entitled to use the separate sandboxed compiler, ANECompilerService. launchd runs aned as root and publishes the com.apple.appleneuralengine Mach service; a related per-user daemon is called aneuserd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.aned"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/aned`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Apps would probably lose Neural Engine access. Models might fail to load, or run on the CPU or GPU if the app allows it. ([inferred](https://ane-guide.readthedocs.io/en/latest/appendices/d-glossary.html))

## Why it gets busy

- An app loads a model for the first time, so it is compiled. One M6 Mac mini user reported that almost all compile time was CPU time in ANECompilerService. ([reported](https://developer.apple.com/forums/thread/850058))
- Very large local models. On one M5 Max running macOS 27.0.1, the aned cache grew by about 20 GB per model chunk and filled the internal disk. ([reported](https://github.com/Anemll/anemll-forge/issues/14))
- Low free disk space. A developer says macOS can then reclaim compiled programs, so loads fail and the app recompiles. ([reported](https://github.com/Anemll/anemll-forge/issues/12))

**Normal or not?** A slow first load followed by fast loads is normal; compiling the same model on every load suggests a problem, in one report caused by low free disk space.

## What you can do

- If large local models fail to load or recompile each time, free disk space before compiling. The Anemll developer suggests 30 GB or more; one user saw the errors stop with 44 GB free. **Risk:** Low, if you remove only files you know. Very large models can need far more space. ([reported](https://github.com/Anemll/anemll-forge/issues/12))
- Do not delete only the aned cache to gain space. The Anemll developer says you can delete the Core AI cache on its own. **Risk:** Deleting only the aned cache can leave Core AI records pointing to missing programs, so those models fail to load. Deleting the Core AI cache forces a recompile at next load. ([reported](https://github.com/Anemll/anemll-forge/issues/12))

## What it can reach

- **Entitlements:** 17, among them protected system storage (3), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.appleneuralengine`, `com.apple.appleneuralengine.private`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.rootless.storage.ane_model_cache`, `com.apple.rootless.storage.triald`

**Kernel and hardware:** `com.apple.ane.iokit-user-access`, `com.apple.private.kernel.override-cpumon`

**Other:** `com.apple.ANECompilerService.allow`, `com.apple.ANELargeModelCompilerService.allow`, `com.apple.PerfPowerServices.data-donation`, `com.apple.developer.hardened-process`, `com.apple.private.ANEStorageMaintainer.allow`, `com.apple.private.MobileContainerManager.allowed`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.runningboard.process-state`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `/Library/Caches/com.apple.aned`: Compiled Neural Engine programs (model.hwx files), in a folder for each macOS build. A user reported about 20 GB per chunk for one very large model. ([source](https://github.com/Anemll/anemll-forge/issues/14))

## launchd jobs

- `com.apple.aned` (daemon): `/System/Library/LaunchDaemons/com.apple.aned.plist`

## Security history

- [CVE-2026-84633](https://support.apple.com/en-us/149035), fixed in macOS Golden Gate 27: An app may be able to break out of its sandbox. Apple names the component, not aned. Apple names the component Apple Neural Engine, not this process.
- [CVE-2026-86877](https://support.apple.com/en-us/149035), fixed in macOS Golden Gate 27: A malicious app may be able to delete files for which it does not have privileges. Apple names the component, not aned. Apple names the component Apple Neural Engine, not this process.
- [CVE-2026-84634](https://support.apple.com/en-us/149035), fixed in macOS Golden Gate 27: An app may be able to cause unexpected system termination or write kernel memory. Apple names the component, not aned. Apple names the component Apple Neural Engine, not this process.
- [CVE-2026-65408](https://support.apple.com/en-us/149035), fixed in macOS Golden Gate 27: An app may be able to cause unexpected system termination. Apple names the component, not aned. Apple names the component Apple Neural Engine, not this process.
- [CVE-2026-84595](https://support.apple.com/en-us/149035), fixed in macOS Golden Gate 27: An app may be able to cause unexpected system termination. Apple names the component, not aned. Apple names the component Apple Neural Engine, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [release-0.2 bundle: every chunk nilErrors on first load on M6 -\> purge/recompile per chunk (~35 min/start), and the retry churn exhausts the disk](https://github.com/Anemll/anemll-forge/issues/12) (GitHub (Anemll/anemll-forge), 2026-10-11): Developer's logs, tests and cleanup advice on how low disk space breaks compiled models.
2. [M5 Max: compiled ANE cache ~20 GB per chunk (~340 GB total); topological-sort retry on every chunk; quick-test jetsam-killed at 36 GB](https://github.com/Anemll/anemll-forge/issues/14) (GitHub (Anemll/anemll-forge), 2026-10-13): Measures the aned cache filling the internal disk with a very large model.
3. [ANEForge: Python for direct computation on the Apple Neural Engine](https://arxiv.org/html/2606.17090) (arXiv, 2026-10-15): Research paper, tested on macOS 26, on how work reaches the Neural Engine.
4. [5. Software stack](https://ane-guide.readthedocs.io/en/latest/part-2-reaching/05-software-stack.html) (ane-guide.readthedocs.io): Shows aned's place between apps, the compiler service and the kernel driver.

## Not known yet

- A supported way to turn it off
- What it connects to

## Discuss aned

Seen it use too much CPU, or know what is missing here? [Open an issue about aned](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=aned%3A%20&process=aned) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22aned%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aned.md)
