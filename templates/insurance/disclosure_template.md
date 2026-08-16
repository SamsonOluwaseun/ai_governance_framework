# AI Risk Disclosure Statement — Insurance
## [Organisation Name] | [Quarter/Year]

> **Sector context:** Insurance AI is subject to FCA principles (Consumer Duty, fair treatment), PRA supervisory expectations on model risk, EU AI Act (high-risk: risk assessment for life/health insurance), Solvency II / IFRS 17 model requirements, and ICO guidance on automated decision-making in insurance.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Executive** | [Chief Actuary / Chief Risk Officer / CTO — named] |
| **Review Body** | [Audit & Risk Committee / Board] |
| **Date of Sign-off** | [DD Month YYYY] |
| **Next Review Due** | [Maximum 12 months] |

**Signature:** _____________________________ **Date:** _____________

---

## Section 1 — AI Systems in Production

| System | Purpose | Data Processed | Decision | EU AI Act Risk | Actuarial Sign-off? |
|--------|---------|---------------|---------|---------------|--------------------| 
| [Underwriting model] | Assesses risk and sets premium for [product] | Application data, claims history, bureau data, [telematics if applicable] | Premium determination — automated within bands; human review outside | High-risk (life/health) / Standard | Yes — [Chief Actuary name] |
| [Claims fraud detection] | Identifies potentially fraudulent claims | Claims data, claimant history, network analysis | Flags for human investigation — no automatic rejection | High-risk | Yes |
| [Claims triage AI] | Routes and prioritises incoming claims | Claim description, policy data | Priority routing — human claims handler manages | Standard | No |
| [Customer churn prediction] | Identifies customers likely to lapse | Policy data, payment history, engagement | Informs retention outreach — human decision | Standard | No |

### 1.2 Actuarial Standard Compliance

All pricing and reserving AI models must be signed off by a Fellow of the Institute and Faculty of Actuaries (FIA) or equivalent:

| Model | Signing Actuary | FIA Number | Sign-off Date | Next Review |
|-------|----------------|-----------|--------------|-------------|
| [Underwriting model] | [Name] | [FIA#] | [Date] | [Date] |

**Evidence required:** Actuarial sign-off records. Model validation reports. DPIA for each system processing personal data. Consumer Duty outcome monitoring.

---

## Section 2 — Active Failure Mode Monitoring

| Failure Mode | Insurance-Specific Risk | Detection | Threshold |
|-------------|------------------------|-----------|-----------|
| **Proxy discrimination in underwriting** | Using features correlated with protected characteristics to indirectly discriminate | Proxy analysis; disparate impact testing | Any confirmed proxy discrimination |
| **Adverse selection** | Model systematically misprices a risk segment, attracting unprofitable business | Loss ratio monitoring by segment | Segment loss ratio >20% above book |
| **Claims fraud model false positives** | Legitimate claims delayed or denied due to incorrect fraud flag | Overturn rate on investigated claims | Overturn rate >15% |
| **Premium model drift** | Macroeconomic changes render pricing assumptions invalid | Premium vs. claims correlation monitoring | Combined ratio deterioration >5% |
| **LLM claims assistant hallucination** | AI provides incorrect policy terms to claimants | Accuracy sampling; complaint monitoring | Any confirmed incorrect policy term |

---

## Section 3 — Human Escalation & Override Pathways

| Trigger | Escalation | Policyholder Right |
|---------|-----------|-------------------|
| Claim declined (any reason) | Human review available on request | Explicit right to human review; IPSO / FOS complaint right |
| Premium materially higher than expected | Senior underwriter review | Right to explanation; right to decline |
| Fraud investigation initiated | Claims Director → Legal | Informed of investigation status |
| FCA enquiry re AI | Legal → CRO → CEO → Board | Board notification |

**Policyholder right to explanation:** Any policyholder whose claim is declined or whose premium is materially affected by an AI system is entitled to a plain language explanation of the factors involved and a human review on request.

---

## Section 4 — Known Unknowns & Transparency Limits

| Limitation | Policyholder Risk | Action |
|-----------|-----------------|--------|
| [Telematics model behaviour in extreme weather] | Model trained on [years] may not reflect climate-changed driving conditions | Climate scenario testing; actuarial overlay |
| [Third-party bureau model] | We cannot audit [bureau name]'s scoring model | Contractual audit rights; independent benchmarking |
| [Emerging risk classes] | AI trained on historical claims cannot price genuinely novel risks (e.g. AI liability, cyber for new attack vectors) | Human actuarial judgement for emerging risks; explicit exclusions where pricing confidence is low |
