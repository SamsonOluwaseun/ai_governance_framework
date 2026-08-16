# AI Codebase Context Manifest (ACCM)
## Specification v1.0

---

## What Is the ACCM?

The AI Codebase Context Manifest is a machine-readable file — `.ai-context.json` — that lives at the root of any codebase where an AI agent has written, reviewed, or materially modified production code.

It serves two audiences simultaneously:

**For humans:** A record of what AI systems were involved in building this codebase, what architectural decisions were made, what humans reviewed and signed off, and what must not be changed without explicit human approval.

**For future AI agents:** A structured context document that allows an AI agent onboarding to this codebase to understand its architecture, constraints, history, and the governance boundaries within which it must operate.

---

## Why This Exists

The civil service problem that created this standard:

> *A civil servant uses an AI tool to draft a policy document, analyse data, or modify production code. The AI changes something. The civil servant moves on. The next person — or the next AI agent — has no record of what was built, why, or what must not change.*

This happens in every sector. A developer uses an AI coding agent to build a feature. The agent makes 400 changes across 30 files. The developer reviews 20 of them carefully and the rest cursorily. Six months later, a new AI agent is asked to continue the work. Without context, it has no way to distinguish the intentional architectural decisions from the incidental ones.

The ACCM solves this by requiring a chain of custody document for AI-touched codebases.

---

## The `.ai-context.json` Schema

```json
{
  "$schema": "https://ai-governance-disclosure.org/accm/v1.0/schema.json",
  "accm_version": "1.0",
  "manifest_date": "YYYY-MM-DD",
  "manifest_author": {
    "name": "Full name of the human who created or last updated this manifest",
    "role": "Job title",
    "contact": "email or GitHub handle"
  },

  "project": {
    "name": "Repository or project name",
    "description": "What this codebase does in plain language",
    "primary_language": "e.g. Python, TypeScript, SQL",
    "deployment_environment": "e.g. AWS Lambda, NHS server, on-prem",
    "criticality": "HIGH | MEDIUM | LOW",
    "criticality_reason": "Why this criticality level was assigned"
  },

  "ai_systems_used": [
    {
      "system": "Name of AI system (e.g. Claude Sonnet 4.6, GitHub Copilot)",
      "provider": "Anthropic / GitHub / OpenAI / etc.",
      "version_or_date": "Model version or date range of use",
      "role": "What this AI system was used for in this codebase",
      "scope": "Which files or components it touched (or 'all' if pervasive)",
      "human_reviewed_percentage": "Estimated % of AI output reviewed by a human before merge"
    }
  ],

  "architectural_decisions": [
    {
      "decision": "Plain language description of the architectural choice",
      "rationale": "Why this choice was made",
      "ai_suggested": true,
      "human_approved_by": "Name and role of human who approved this decision",
      "must_not_change_without_review": true,
      "change_review_reason": "Why this decision is sensitive to change"
    }
  ],

  "human_review_log": [
    {
      "date": "YYYY-MM-DD",
      "reviewer": "Name and role",
      "scope": "What was reviewed (component, PR, full codebase audit)",
      "outcome": "Approved / Approved with changes / Rejected",
      "notes": "Any significant findings or required changes"
    }
  ],

  "constraints": {
    "ai_must_not_touch": [
      "List of files, directories, or components that AI agents must not modify without explicit human approval",
      "e.g. /config/production.env",
      "e.g. /auth/ (authentication module — any change requires security review)"
    ],
    "ai_must_not_do": [
      "List of actions AI agents must not take in this codebase",
      "e.g. Do not modify database schema without running migration tests",
      "e.g. Do not change API response structures without updating client contracts"
    ],
    "data_sensitivity": "Description of any sensitive data this codebase handles and governance constraints"
  },

  "intended_architecture": {
    "summary": "Brief description of the intended architecture — what this should look like",
    "key_components": [
      {
        "name": "Component name",
        "purpose": "What it does",
        "boundary": "What it should and should not do"
      }
    ],
    "known_technical_debt": [
      "List of known issues that were accepted as debt and should not be 'fixed' by an AI agent without review"
    ]
  },

  "future_agent_guidance": {
    "welcome_message": "A plain-language note to the next AI agent working on this codebase",
    "start_here": "The entry point, file, or documentation a new agent should read first",
    "common_mistakes_to_avoid": [
      "Mistakes that previous AI agents made or that the architecture makes likely"
    ],
    "questions_to_ask_before_changing": [
      "Questions an AI agent should ask (or check the answer to) before making significant changes"
    ]
  },

  "governance": {
    "organisation": "Organisation name",
    "accountability_owner": "Name and role of the human ultimately accountable for this codebase",
    "disclosure_reference": "Link to the organisation's AI Risk Disclosure Statement (ARDF)",
    "last_governance_review": "YYYY-MM-DD",
    "next_governance_review": "YYYY-MM-DD"
  }
}
```

---

## Required vs Optional Fields

| Field | Required | Notes |
|-------|---------|-------|
| `accm_version` | ✅ | Always "1.0" for this spec version |
| `manifest_date` | ✅ | ISO 8601 date |
| `manifest_author` | ✅ | A named human, not a team or role |
| `project.name` | ✅ | |
| `project.criticality` | ✅ | HIGH / MEDIUM / LOW |
| `ai_systems_used` | ✅ | At least one entry required |
| `human_review_log` | ✅ | At least one entry required |
| `constraints.ai_must_not_touch` | ✅ | Can be an empty array if no constraints, but must be present |
| `architectural_decisions` | Recommended | Required for HIGH criticality |
| `intended_architecture` | Recommended | Required for HIGH criticality |
| `future_agent_guidance` | Recommended | Strongly encouraged for all codebases |
| `governance.disclosure_reference` | Required for PUBLIC SECTOR | Recommended for all |

---

## Versioning

The ACCM is a living document. When you make significant changes to the codebase:

1. Update `manifest_date`
2. Add an entry to `human_review_log`
3. Add or update `architectural_decisions` if new decisions were made
4. Update `constraints` if new AI restrictions were added

Treat the ACCM like a changelog for AI governance: append, don't overwrite.

---

## Integration with the ARDF

The ACCM is the development-level companion to the organisation-level AI Risk Disclosure (ARDF). The relationship:

- The ARDF states that the organisation uses AI in production and what governance applies
- The ACCM states, for a specific codebase, how AI was used and what the chain of custody is

The `governance.disclosure_reference` field in the ACCM links the two documents.

---

## Tooling (Planned for v1.5)

- JSON Schema for validation: `accm/schema/v1.0.json`
- CLI validator: `npx accm-validate .ai-context.json`
- GitHub Action: automatically checks that `.ai-context.json` is updated when AI-related commits are detected

---

*ACCM Specification v1.0 | ai-governance-disclosure project*
