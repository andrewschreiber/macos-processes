---
name: "kernel_task"
summary: "The macOS kernel, shown as a process. It takes up CPU time on purpose when the processor needs to cool down."
summary_basis: documented
path: "/System/Library/Kernels/kernel"
kind: kernel
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# kernel\_task

The macOS kernel, shown as a process. It takes up CPU time on purpose when the processor needs to cool down.

macOS 13 to 27 · Macs and VMs · kernel

[Web page with charts](https://usesour.com/docs/macos/kernel_task)

## Why is kernel\_task using so much CPU?

- The CPU is hot, or conditions could make it hot. kernel\_task then limits the CPU time that intensive processes get, even if the Mac does not feel hot. ([support.apple.com](https://support.apple.com/en-nz/102172), documented)
- Heavy network or disk traffic. In one test on a Mac mini M4 with macOS 27.2.1, a large download raised kernel\_task without thermal pressure. ([computingforgeeks.com](https://computingforgeeks.com/?p=195547), reported)
- Running virtual machines, whose disk and network traffic passes through the host kernel and can appear as kernel\_task. ([computingforgeeks.com](https://computingforgeeks.com/?p=195547), reported)
- Dusty air ducts, direct sunlight or poor airflow, which keep the Mac hot. ([eclecticlight.co](https://eclecticlight.co/2024/07/11/why-is-kernel_task-taking-so-much-cpu/), reported)
- On some MacBook Pro models, charging through the left ports with other devices also on the left. ([imore.com](https://www.imore.com/heres-why-you-should-probably-charge-your-macbook-using-ports-its-right-side), reported)

**Normal or not?** If heat is the reason, activity drops by itself when the CPU cools, Apple says. To check, one guide runs: sudo powermetrics --samplers thermal,cpu\_power -i 2000 -n 1. A busy kernel\_task with pressure at Nominal points to workload such as network or disk traffic, not heat.

## What you can do

- In Activity Monitor, find and quit the apps or processes that use the CPU intensely. **Risk:** Apple names none. Save your work first. ([support.apple.com](https://support.apple.com/en-nz/102172), documented)
- Clear the vents, move the Mac out of sunlight and improve airflow. Leave it on so the fans keep running. **Risk:** The article names none. ([eclecticlight.co](https://eclecticlight.co/2025/07/22/kernel_task-and-summer-heat/), reported)
- On a MacBook Pro charging on the left, move the charger to a right-side port. In one report kernel\_task went away within about 15 seconds. **Risk:** None known. The report is from 2020 and concerns models with ports on both sides. ([imore.com](https://www.imore.com/heres-why-you-should-probably-charge-your-macbook-using-ports-its-right-side), reported)
- Compare in safe mode. If the load is gone, turn login items and extensions back on one at a time to find the cause. **Risk:** A test for third-party startup software, not a repair. ([computingforgeeks.com](https://computingforgeeks.com/?p=195547), reported)

## Is kernel\_task a virus?

No. It is the kernel itself, so there is no program file to check.

## Can I disable kernel\_task?

- Everything. macOS cannot run without its kernel. (inferred)
- It cannot be quit. Its limiting of the CPU is deliberate and protects against heat. ([computingforgeeks.com](https://computingforgeeks.com/?p=195547), reported)

## What does kernel\_task do?

Apple describes the kernel environment as Mach, BSD, the I/O Kit, file systems and networking, so driver, disk and network activity can show up as kernel\_task time.

**Starts.** With the system.

**Connected with.** Activity Monitor, Cooling and fan noise, Drivers and connected devices, Disk and network activity, Virtual machines.

## What it costs

| Measurement | Result |
|---|---|
| CPU time, minimal VM image | 263.12 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.

## Security history

- [CVE-2026-132463](https://support.apple.com/en-bn/150143), fixed in macOS 27.3: A remote attacker may be able to cause unexpected system termination or corrupt kernel memory. Apple names the component Kernel, not this process.
- [CVE-2026-132460](https://support.apple.com/en-bn/150143), fixed in macOS 27.3: A remote attacker may be able to cause unexpected system termination or corrupt kernel memory. Apple names the component Kernel, not this process.
- [CVE-2026-132409](https://support.apple.com/en-bn/150143), fixed in macOS 27.3: An app may be able to gain root privileges. Apple names the component Kernel, not this process.
- [CVE-2026-132491](https://support.apple.com/en-bn/150143), fixed in macOS 27.3: Connecting to a malicious NFS server may lead to kernel memory corruption. Apple names the component Kernel, not this process.
- [CVE-2025-46285](https://support.apple.com/en-us/125886), fixed in macOS 26.2: An app may be able to gain root privileges. Apple names the component Kernel, not this process.

## Discussion elsewhere

1. [kernel\_task and WindowServer High CPU on Mac: Diagnose and Fix](https://computingforgeeks.com/?p=195547) (ComputingForGeeks, 2026-11-26): Commands and measurements that separate heat from network or virtual machine load on macOS 27.
2. [If kernel\_task is using a large percentage of your Mac CPU](https://support.apple.com/en-nz/102172) (Apple Support, 2025-03-18): Apple's short explanation of why kernel\_task uses CPU.
3. [Why is kernel\_task taking so much CPU?](https://eclecticlight.co/2024/07/11/why-is-kernel_task-taking-so-much-cpu/) (The Eclectic Light Company, 2024-07-11): Causes of overheating, including rare sensor faults.
4. [Why is kernel\_task eating my CPU?](https://eclecticlight.co/2020/04/25/why-is-kernel_task-eating-my-cpu/) (The Eclectic Light Company, 2020-04-25): The thermal sensor near the left USB-C ports of many MacBook Pro models.
5. [kernel\_task and summer heat](https://eclecticlight.co/2025/07/22/kernel_task-and-summer-heat/) (The Eclectic Light Company, 2025-07-22): Ways to cool a Mac in hot weather, with useful reader comments.

## What is missing

Cost on a logged-in desktop, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about kernel\_task](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=kernel_task%3A%20&process=kernel_task) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22kernel_task%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
