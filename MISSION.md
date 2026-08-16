# Mission

## Why We Built This

In 2026, the most consequential gap in AI governance is not the absence of regulation — regulators are moving. The EU AI Act is live. The FCA has published guidance. The UK Cabinet Office has frameworks for civil servants. The US launched Gold Eagle.

The gap is that **most organisations have nothing concrete to show for their internal governance commitments.**

A bank can produce a Pillar 3 disclosure detailing its capital risk exposures to the nearest basis point. The same bank cannot tell you which of its customer-facing systems uses an AI model, who is accountable when that model fails, or what it does not yet know about how the model behaves.

This is a governance failure — not a knowledge failure. The knowledge exists inside organisations. The problem is there is no standard format for making it visible, verifiable, and accountable.

`ai-governance-disclosure` exists to close that gap.

---

## The Financial Disclosure Analogy

When a public company discloses financial risk, it does four things:

1. **States what it has** — assets, liabilities, exposures
2. **States what it monitors** — risk metrics, limits, triggers
3. **States what happens when limits are breached** — escalation, remediation, board notification
4. **States what it does not know** — forward-looking risk factors, model uncertainty, unknown unknowns

This structure exists not because regulators are clever, but because decades of financial crises taught the world that opacity is the precondition for catastrophe. LTCM, Enron, Lehman Brothers — all were failures of disclosure before they were failures of risk management.

AI systems deployed in critical infrastructure — credit decisions, clinical triage, fraud detection, network routing, benefits eligibility — are now as consequential as any balance sheet exposure. They deserve the same disclosure discipline.

---

## The Dimon Precedent

In August 2026, JPMorgan CEO Jamie Dimon began recruiting more than 40 corporations across financial services, energy, water, utilities, telecommunications, and critical infrastructure to a voluntary AI threat prevention alliance — an expansion of the Alliance for Critical Infrastructure.

This is significant for two reasons. First, it signals that the most sophisticated risk managers in the world believe AI risk is real, near-term, and cross-sectoral — not a distant concern but an operational liability. Second, it is voluntary. Dimon is not waiting for the SEC or the Basel Committee. He is building the standard before regulators mandate it — which is how the most durable governance frameworks always emerge.

This project is the open-source response to that signal.

---

## The Civil Service Problem

There is a specific failure mode in government and public sector AI adoption that the private sector rarely faces: **AI systems are adopted without handover documentation.** A civil servant uses an AI tool to draft a policy, analyse data, or route a case. The AI modifies something. The civil servant moves on. The next person — or the AI agent advising them — has no record of what the original system did, why, or what must not change.

The AI Codebase Context Manifest (ACCM) addresses this directly. Every deployment of AI in a government context should ship with a documented context that survives the individuals who deployed it.

---

## What Success Looks Like

A practitioner at a bank, an NHS trust, a telecoms operator, or a government department should be able to:

1. Open this repository
2. Find their sector template in under two minutes
3. Produce a first draft disclosure in under a day
4. Have that disclosure reviewed, signed, and published before the end of the week

The measure of this framework is not how many organisations fork it. It is how many organisations **sign** it.

---

*ai-governance-disclosure is an independent open-source project. Not affiliated with JPMorgan Chase, the FCA, or any regulatory body.*
