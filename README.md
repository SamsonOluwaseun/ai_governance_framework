# ai-governance-disclosure

> **The open-source AI Risk Disclosure Framework** — industry-specific templates, evidence requirements, and governance standards for organisations deploying AI in production.

[![Version](https://img.shields.io/badge/version-1.0.0-blue)](ROADMAP.md)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen)](CONTRIBUTING.md)
[![GitHub Pages](https://img.shields.io/badge/interactive_tool-live-orange)](https://SamsonOluwaseun.github.io/ai_governance_framework/)

---

## Why This Exists

In August 2026, JPMorgan CEO Jamie Dimon began recruiting 40+ corporations across financial services, energy, utilities, telecoms, and critical infrastructure to join a cross-industry AI threat prevention alliance — the voluntary counterpart to emerging regulation from the EU AI Act, the FCA, and the Bank of England.

**Voluntary frameworks only work if organisations have a concrete artefact to produce.**

`ai-governance-disclosure` is that artefact. It is the AI-era equivalent of a financial risk disclosure — a structured, signed, publicly accountable statement of what AI systems an organisation runs, what failure modes it monitors, what human escalation paths exist, and what it honestly does not yet know.

This is not a compliance checkbox. It is a **governance commitment** — and like a financial disclosure, it carries the weight of a named signatory.

---

## Two Components, One Framework

### Component 1 — ARDF: AI Risk Disclosure Framework
Four-section disclosure templates, evidence requirements, accountability blocks, and regulatory compatibility notes. One universal structure, six industry-specific implementations.

### Component 2 — ACCM: AI Codebase Context Manifest
A development governance standard. Any codebase where an AI agent has written, reviewed, or modified production code ships with a machine-readable `.ai-context.json` file. This ensures future developers — human or AI — can understand what was built, why, and what must not be changed without review.

---

## The Four Disclosure Sections

```
Section 1 — AI Systems in Production
  What AI does, what data it touches, what decisions it influences

Section 2 — Active Failure Mode Monitoring
  What we watch for, how we detect it, our monitoring cadence

Section 3 — Human Escalation & Override Pathways
  Who is responsible, how humans intervene, what triggers escalation

Section 4 — Known Unknowns & Transparency Limits
  What we cannot yet audit, third-party dependencies we cannot inspect,
  and what we are actively working to understand
```

---

## Choose Your Sector

| Sector | Template | Worked Example |
|--------|----------|----------------|
| 🏦 Finance & Banking | [template](templates/finance/disclosure_template.md) | [example](templates/finance/worked_example.md) |
| 🛡️ Insurance | [template](templates/insurance/disclosure_template.md) | — *(contribute one — see [CONTRIBUTING.md](CONTRIBUTING.md))* |
| 🏥 Health & Life Sciences | [template](templates/health/disclosure_template.md) | — *(contribute one)* |
| 📡 Telecommunications | [template](templates/telecommunications/disclosure_template.md) | — *(contribute one)* |
| 💻 Technology | [template](templates/technology/disclosure_template.md) | — *(contribute one)* |
| 🏛️ Public Sector / Civil Service | [template](templates/public-sector/disclosure_template.md) | — *(UK-specific guidance is built into the template itself)* |

---

## Try the Interactive Tool

👉 **[Open the Disclosure Builder](https://SamsonOluwaseun.github.io/ai_governance_framework/)**

Select your sector → Answer the prompts → Generate a draft disclosure → Copy or export.

No account. No data stored. Runs entirely in your browser.

---

## Quick Start

```bash
git clone https://github.com/SamsonOluwaseun/ai_governance_framework.git
cd ai_governance_framework/templates/finance   # replace with your sector
cp disclosure_template.md my-org-disclosure-2026.md
# Follow ../../framework/EVIDENCE_REQUIREMENTS.md for what proof to attach
```

---

## Roadmap

| Version | Focus | Status |
|---------|-------|--------|
| v1.0 | Core templates, 6 industry sectors, ACCM spec | ✅ Released |
| v1.5 | Interactive builder (GitHub Pages), regulatory map | 🔄 In Progress |
| v2.0 | Community validation, sector working groups | 📋 Planned |
| v3.0 | Certification pathway, third-party audit integration | 🔮 Vision |

→ [Full Roadmap](ROADMAP.md) · [MISSION.md](MISSION.md) · [CONTRIBUTING.md](CONTRIBUTING.md) · [IMPLEMENTER.md](IMPLEMENTER.md)

---

*Not legal advice. Does not replace regulatory compliance obligations. A voluntary governance standard designed to complement applicable law.*
