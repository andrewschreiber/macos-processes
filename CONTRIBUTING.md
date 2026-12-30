# Contributing

Tell us what you saw: [open an issue](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml) about the process. One observation is enough.
For corrections, missing facts and better links you can also edit the page in `processes/` and open a pull request.

- Give a source for each claim, and say which macOS version you saw it on.
- Mark it **documented** (Apple says so), **reported** (somebody says so) or **inferred** (you reason from the file).
- Do not write that a process is safe to disable. Write what you removed, on which version, and what you checked.
- Links: the page must be about this process and add something. No sites that sell Mac cleaners.
- No exploit steps, and no way around a protection of macOS.

The pages are generated. A maintainer copies a merged edit into `data/research/<name>.json`, so that it survives the next run.

| Script | Does |
|---|---|
| `tools/inventory.mts` | Reads launchd jobs, signatures and entitlements from the Mac it runs on |
| `tools/research.mts` | Researches each process on the web, one model call each |
| `tools/audit.mts` | A second reading: opens the cited sources again and corrects each claim |
| `tools/concise.mts` | Shortens the texts, and refuses a new wording that changes a fact |
| `tools/verify.mts` | Checks each link, CVE and ATT&CK ID |
| `data/measurements.json` | Our VM measurements (the raw files are not public) |
| `tools/render.mts` | Writes the pages, `index.json` and `llms.txt` |
