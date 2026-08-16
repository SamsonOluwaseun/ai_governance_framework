# IMPLEMENTER.md
## Build Context for Developers and AI Agents

> This file exists so that any developer — human or AI — who continues work on this repository understands the decisions already made, the constraints that must be preserved, and the context needed to contribute correctly.
>
> This is also the first live implementation of the ACCM (AI Codebase Context Manifest) principle embedded in this very project.

---

## What This Project Is

`ai-governance-disclosure` is an open-source governance framework with two components:

1. **ARDF** — AI Risk Disclosure Framework: 4-section disclosure templates for 6 industry sectors
2. **ACCM** — AI Codebase Context Manifest: a development governance standard for AI-touched codebases

It is not an application. It is a document-based framework with one interactive HTML tool (the disclosure builder at `docs/index.html`).

---

## Architecture Decisions

### Why Markdown, Not a Database or CMS
Templates are in plain Markdown so they are:
- Human-readable without tooling
- Diffable in Git (governance changes are tracked)
- Forkable without infrastructure
- Renderable on GitHub natively

Do not introduce a CMS, database, or build system unless the community explicitly votes for it via RFC.

### Why a Single HTML File for the Interactive Tool
`docs/index.html` is intentionally self-contained — no npm, no bundler, no CDN dependencies for core functionality. This ensures it works:
- As a GitHub Pages deployment with zero configuration
- As a local file opened in a browser
- In environments with restricted internet access (government, NHS)

External dependencies (fonts, icons) may be loaded from CDN but must degrade gracefully.

### Why Six Sectors
Finance, Insurance, Health, Telecoms, Technology, and Public Sector were chosen because:
- They are the sectors named by Dimon's alliance and the EU AI Act's high-risk categories
- They cover the majority of AI deployments that affect citizens directly
- The maintainers have direct experience in these sectors

New sectors can be added via the RFC process in v2.0. Do not add sectors ad hoc without community review.

### Why Four Sections, Not Three
The original brief had three sections. Section 4 (Known Unknowns) was added because:
- The most honest and valuable part of a financial risk disclosure is forward-looking uncertainty
- Without it, the framework creates incentives to only disclose what is already under control
- It specifically addresses the DSPT/AI Act requirement for organisations to acknowledge audit limits

Do not remove Section 4 or merge it into another section.

### Why the Accountability Block Is Mandatory
The accountability block (named signatory + role + review date) is non-negotiable because:
- Without a named human, the disclosure is a marketing document
- This mirrors how financial disclosures work (CFO/CEO signature)
- It is the mechanism that makes the framework legally and ethically meaningful
- It directly addresses the requirement that "a human is responsible for any code pushed by AI"

Do not make the accountability block optional, even in simplified versions.

---

## File Structure

```
ai_governance_framework/
├── README.md                          Main project overview
├── MISSION.md                         Why this exists
├── ROADMAP.md                         Version plan
├── IMPLEMENTER.md                     This file — build context
├── CONTRIBUTING.md                    How to contribute
├── CODE_OF_CONDUCT.md                 Community standards
├── LICENSE                            MIT
├── .gitignore
├── .github/
│   └── ISSUE_TEMPLATE/                Bug reports, features, sector proposals
├── framework/
│   ├── UNIVERSAL_TEMPLATE.md          The master 4-section template (accountability block lives inline in this file)
│   ├── EVIDENCE_REQUIREMENTS.md       What proof is required per section
│   └── REGULATORY_MAP.md              Compatibility with existing frameworks
├── templates/
│   ├── finance/                       Finance-specific template + worked example
│   ├── insurance/
│   ├── health/
│   ├── telecommunications/
│   ├── technology/
│   └── public-sector/                 UK-specific guidance is built into the template
├── accm/
│   ├── SPEC.md                        The ACCM specification
│   └── example/
│       └── .ai-context.json           This repo's own manifest
├── docs/
│   └── index.html                     Interactive disclosure builder (GitHub Pages)
├── test/
│   └── check_links.mjs                Zero-dependency internal link checker
└── linkedin_launch_post.md            Launch content (gitignored — not published)
```

---

## Constraints for AI Agents Continuing This Work

If you are an AI agent reading this file to understand how to contribute to this project:

1. **Do not modify the 4-section structure** of the universal template without opening an RFC issue and receiving explicit human approval.

2. **Do not add tooling dependencies** (npm, pip, Docker, etc.) to the core framework without a community discussion. The project must remain deployable with zero local setup.

3. **Do not change the accountability block** from mandatory to optional under any framing.

4. **Do update `accm/example/.ai-context.json`** with a record of your contribution when you make changes. This is the live demonstration of the ACCM standard.

5. **Do open a draft PR** rather than pushing directly to main, even if you have write access.

6. **The tone of all content** should be practitioner-first: concrete, direct, and free of regulatory jargon where plain language works equally well.

---

## Current Build State (v1.0)

| File | Status | Notes |
|------|--------|-------|
| README.md | ✅ Complete | |
| MISSION.md | ✅ Complete | |
| ROADMAP.md | ✅ Complete | |
| IMPLEMENTER.md | ✅ Complete | This file |
| CONTRIBUTING.md | ✅ Complete | |
| CODE_OF_CONDUCT.md | ✅ Complete | |
| LICENSE | ✅ Complete | MIT |
| framework/UNIVERSAL_TEMPLATE.md | ✅ Complete | Accountability block is Section 0 of this file |
| framework/EVIDENCE_REQUIREMENTS.md | ✅ Complete | |
| framework/REGULATORY_MAP.md | ✅ Complete | |
| accm/SPEC.md | ✅ Complete | |
| accm/example/.ai-context.json | ✅ Complete | This repo's own manifest |
| templates/finance/ | ✅ Complete | Template + worked example |
| templates/insurance/ | ✅ Complete | Template only |
| templates/health/ | ✅ Complete | Template only |
| templates/telecommunications/ | ✅ Complete | Template only |
| templates/technology/ | ✅ Complete | Template only |
| templates/public-sector/ | ✅ Complete | Template only (UK-specific, includes inline sector guidance) |
| docs/index.html | ✅ Complete | Interactive builder |
| test/check_links.mjs | ✅ Complete | Internal link checker |
| linkedin_launch_post.md | ✅ Complete | Not published — gitignored |

**Next: v1.5** — ACCM JSON Schema validation, additional worked examples (insurance, health, telecoms, technology, public sector), first community translation.
