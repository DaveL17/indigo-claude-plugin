---
name: review
description: >-
  This skill should be used when the user asks to "review my Indigo plugin",
  "review this plugin change", "review this plugin PR", "audit an Indigo plugin",
  "check my plugin before release", "lint my Indigo plugin", "is this plugin safe to
  ship", or asks for a code review of files inside an .indigoPlugin bundle. Runs a
  deterministic lint of the bundle, then checks the change against the known
  Indigo-specific traps that general code review and passing tests miss.
---

# Indigo Plugin Review

Reviews an Indigo plugin, or a change to one, for mistakes that are specific to Indigo. It runs
alongside a general code review, not instead of one.

The full procedure is in `commands/review.md`. Read it before reviewing. All paths here are
relative to `${CLAUDE_PLUGIN_ROOT}`.

## The two layers

1. **Lint.** Run the script and report what it finds:

   ```bash
   python3 "${CLAUDE_PLUGIN_ROOT}/tools/lint_plugin.py" "<path to the .indigoPlugin bundle>" --base origin/main
   ```

   Errors are defects. Warnings come from a heuristic, so read the code at each one. A clean lint
   means only that its checks passed.

2. **Judgement.** Read `docs/plugin-dev/gotchas.md` in full and apply each entry's **Detect** line
   to the code under review. Then work through the questions in `commands/review.md` step 3:
   failures that look like real answers, state writes, XML and code agreement, the strictness of
   the test fakes, and release housekeeping.

## Rules for findings

- Every finding has a file and line, the failure it causes, and its source (a lint rule or a
  gotcha entry).
- A claim about Indigo behaviour that neither the gotchas nor `reference/canonical/` settles is
  reported as "Needs measuring", not as a defect.
- Always list what was not checked.

## Where things are

| Need | File |
|------|------|
| Full review procedure and report format | `commands/review.md` |
| The traps, each with a Detect line | `docs/plugin-dev/gotchas.md` |
| Short checklist version | `docs/plugin-dev/tasks.md` → "Review a change" |
| Strict fakes and failure-path tests | `docs/plugin-dev/patterns/testing.md` |
| Lint script | `tools/lint_plugin.py` (`--help` lists the rules) |
