# Contributing to ai-governance-disclosure

Thank you for contributing. This framework exists because practitioners — not just regulators — are building governance norms for AI. Your experience matters here.

---

## What We Welcome

- **New industry templates** — if your sector is not covered, propose one
- **Worked examples** — anonymised, realistic completions of the disclosure template
- **Regulatory updates** — new jurisdictions, updated framework references
- **Translations** — the framework should work in any language
- **Evidence requirement refinements** — if an evidence requirement is unachievable or unclear, say so
- **ACCM improvements** — the Codebase Context Manifest is new; real-world testing will reveal gaps

---

## What We Do Not Accept

- Changes that make the accountability block optional
- Changes that reduce the disclosure to three sections (Section 4 is non-negotiable)
- Industry-specific templates that remove evidence requirements
- PRs generated entirely by AI without human review and sign-off

The last point is intentional. This project is about human accountability for AI. PRs must have a human who reviewed and approved the content.

---

## How to Contribute

### 1. For small changes (typos, clarity, broken links)
Open a PR directly. No issue needed. Before opening it, run `node test/check_links.mjs` (no dependencies required — plain Node) to confirm you haven't introduced a broken internal link.

### 2. For new industry templates
1. Open an issue using the `New Industry Template` template
2. Describe the sector, the key AI use cases, and the regulatory context
3. Wait for maintainer acknowledgement before writing the template
4. Follow the structure in `templates/finance/disclosure_template.md` exactly
5. Include at least one worked example

### 3. For structural changes (adding sections, changing evidence requirements)
1. Open an issue labelled `RFC` (Request for Comment)
2. Describe the change, the reason, and the impact on existing users
3. Allow 14 days for community comment before the PR is opened
4. Maintainer approval required before merge

### 4. For ACCM specification changes
The ACCM spec is versioned separately. Changes require:
1. An RFC issue
2. A version bump in `accm/SPEC.md`
3. Backward compatibility note in the PR

---

## ACCM Requirement for Contributors

When you contribute changes, please update `accm/example/.ai-context.json` with a brief record of what changed and who reviewed it. This is the live demonstration of the standard we are building.

---

## Code of Conduct

Be direct. Be honest. Disagree without being dismissive. The governance problems this framework addresses are serious — treat them seriously.

Full conduct standards: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

---

## Maintainers

Tag `@maintainers` in issues if you need a decision. Maintainer decisions are documented in GitHub Discussions so the reasoning is visible to all.
