# AI Risk Disclosure Statement
## [Organisation Name]
### Disclosure Period: [Quarter/Year] | Version: [X.X] | Classification: Public

---

> **How to use this template:**
> Replace every `[PLACEHOLDER]` with your organisation's information.
> Each section has required evidence — see `EVIDENCE_REQUIREMENTS.md` for what must be attached or referenced.
> This document must be signed by a named accountable individual before publication.
> Review and re-publish at minimum annually, or within 30 days of a material AI system change.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Executive** | [Full name, Job title] |
| **Review Body** | [Board committee / Risk committee / Equivalent] |
| **Date of Sign-off** | [DD Month YYYY] |
| **Next Review Due** | [DD Month YYYY — maximum 12 months] |
| **Document Version** | [1.0] |
| **Previous Version** | [Link or N/A] |

> *By signing this disclosure, the named executive confirms that the information is accurate to the best of their knowledge, that the monitoring systems described are operational, and that the escalation paths described have been tested within the review period.*

**Signature:** _____________________________ **Date:** _____________

---

## Section 1 — AI Systems in Production

*What AI does in our organisation, what data it touches, and what decisions it influences.*

### 1.1 AI System Inventory

For each AI system in production, complete one row:

| System Name | Vendor / In-house | What It Does | Data It Processes | Decisions It Influences | Deployment Date | Risk Classification |
|-------------|------------------|-------------|------------------|------------------------|----------------|---------------------|
| [System A] | [Vendor name / In-house] | [Plain language description] | [Data categories] | [Human-assisted / Automated / Hybrid] | [Date] | [High / Medium / Low] |
| [System B] | | | | | | |

**Risk Classification Guidance:**
- **High** — system output directly determines a consequential outcome affecting an individual (credit decision, clinical triage, benefits eligibility, content moderation)
- **Medium** — system output informs a human decision that determines a consequential outcome
- **Low** — system output has no direct consequential impact on individuals (internal productivity, analytics)

### 1.2 Data Touched

List all personal, sensitive, or regulated data categories processed by AI systems:

- [ ] Personal data (names, addresses, identifiers)
- [ ] Financial data (transactions, credit history, income)
- [ ] Health / medical data
- [ ] Biometric data
- [ ] Special category data (ethnicity, religion, political opinion)
- [ ] Children's data
- [ ] Government / security-classified data
- [ ] Proprietary business data only (no personal data)

**For each personal data category above: state the lawful basis for processing and confirm a DPIA has been completed.**

### 1.3 Third-Party AI Dependencies

| Dependency | Provider | What We Use It For | Can We Audit the Model? | Contractual AI Risk Protections? |
|-----------|---------|-------------------|------------------------|----------------------------------|
| [e.g. GPT-4o, Claude, Gemini] | [Provider] | [Use case] | Yes / No / Partial | Yes / No |

**Evidence required:** System inventory audit dated within 6 months. Data flow diagrams. DPIA register.

---

## Section 2 — Active Failure Mode Monitoring

*What we watch for, how we detect it, and at what frequency.*

### 2.1 Failure Modes We Monitor

| Failure Mode | Description | Detection Method | Monitoring Frequency | Alert Threshold | Last Tested |
|-------------|-------------|-----------------|---------------------|----------------|------------|
| **Model drift** | Performance degrading from baseline | [Automated monitoring / manual review] | [Daily / Weekly / Monthly] | [e.g. >5% accuracy drop] | [Date] |
| **Bias / discriminatory output** | Differential outcomes across protected groups | [Statistical testing / disparity analysis] | [Frequency] | [Threshold] | [Date] |
| **Hallucination / factual error** | AI generating false information presented as fact | [Human review / automated checks] | [Frequency] | [Threshold] | [Date] |
| **Data poisoning** | Adversarial manipulation of training or input data | [Anomaly detection / input validation] | [Frequency] | [Threshold] | [Date] |
| **Unexpected automation** | AI taking actions outside its defined scope | [Audit logs / action monitoring] | [Frequency] | [Threshold] | [Date] |
| **Vendor outage / model change** | Third-party AI system unavailable or silently updated | [Health checks / version pinning] | [Frequency] | [Threshold] | [Date] |
| [Add sector-specific failure modes] | | | | | |

### 2.2 Monitoring Infrastructure

| What We Have | Status | Notes |
|-------------|--------|-------|
| Model performance dashboard | ✅ / ⚠️ / ❌ | |
| Automated bias testing pipeline | ✅ / ⚠️ / ❌ | |
| Input/output logging with retention | ✅ / ⚠️ / ❌ | |
| Incident register for AI-related events | ✅ / ⚠️ / ❌ | |
| Third-party model change notification | ✅ / ⚠️ / ❌ | |
| Human review sample rate defined | ✅ / ⚠️ / ❌ | |

### 2.3 Incident Record (Last 12 Months)

| Incident Date | System | Nature of Failure | Impact | Resolution | Lessons Applied |
|--------------|--------|------------------|--------|-----------|----------------|
| [Date] | [System] | [Description] | [Scope of impact] | [How resolved] | [What changed] |

*If no AI-related incidents in the period: state this explicitly.*

**Evidence required:** Monitoring logs (last 30 days). Incident register. Model performance reports. Bias audit results.

---

## Section 3 — Human Escalation & Override Pathways

*Who is responsible, how humans intervene, and what triggers escalation.*

### 3.1 Accountability Map

| AI System | Business Owner | Technical Owner | Escalation Path | Override Authority |
|-----------|---------------|----------------|----------------|-------------------|
| [System A] | [Name / Role] | [Name / Role] | [Step 1 → Step 2 → Board] | [Who can halt this system] |

### 3.2 Escalation Triggers

The following events automatically trigger human escalation:

- [ ] AI system accuracy drops below [X]% for [Y] consecutive [hours/days]
- [ ] Bias metric exceeds [threshold] for [protected characteristic]
- [ ] AI takes an action outside its defined operational boundary
- [ ] Third-party model is updated without prior notification
- [ ] An individual challenges an AI-influenced decision affecting them
- [ ] A regulatory enquiry references an AI system
- [ ] A data breach involves AI-processed data
- [ ] [Sector-specific trigger — see industry template]

### 3.3 Override & Halt Procedures

| Scenario | Who Can Initiate Override | Time to Override | Fallback Process |
|---------|--------------------------|-----------------|-----------------|
| System producing incorrect outputs | [Role] | [e.g. within 4 hours] | [Manual process / alternative system] |
| Regulatory investigation | [Role] | [Immediate] | [Manual process] |
| Suspected adversarial attack | [Role] | [Immediate] | [Isolate and escalate to CISO] |
| Vendor AI model change | [Role] | [Within 24 hours] | [Version rollback / manual] |

### 3.4 Human-in-the-Loop Commitments

For each High-risk system, state whether a human reviews the AI output before it affects an individual:

| System | Human Review? | Review Rate | Review Role |
|--------|--------------|-------------|-------------|
| [System A] | Always / Sample [X%] / Never | [Rate] | [Job title] |

**Evidence required:** Escalation test records (last 6 months). Override log. Human review audit. Named contacts verified as current.

---

## Section 4 — Known Unknowns & Transparency Limits

*What we cannot yet audit, what we are working to understand, and where our current limits are.*

> *This section is the most important and the hardest to write honestly. The discipline of a financial risk disclosure is that it requires forward-looking uncertainty to be stated plainly. We apply the same discipline here.*

### 4.1 What We Cannot Currently Audit

| Limitation | Description | Why It Exists | What We Are Doing About It | Target Resolution |
|-----------|-------------|--------------|--------------------------|-----------------|
| [e.g. Third-party model internals] | [We cannot inspect the weights or training data of vendor X's model] | [Vendor does not provide model cards / audit access] | [Contractual escalation / evaluating alternatives] | [Date or "no target set"] |
| [e.g. Long-tail edge cases] | [We have not tested system behaviour for [population / scenario]] | [Insufficient test data] | [Ongoing red-teaming] | [Date] |
| [e.g. Multi-system interaction effects] | [We do not know how System A and System B interact when both are active] | [Systems were deployed independently] | [Integration testing underway] | [Date] |

### 4.2 AI Systems We Have Chosen NOT to Deploy (and Why)

*Transparency includes stating what we considered and rejected.*

| Use Case Considered | Why We Did Not Deploy | Decision Date | Review Date |
|--------------------|-----------------------|--------------|-------------|
| [e.g. Fully automated [X] decisions] | [Human oversight requirement / regulatory concern / accuracy insufficient] | [Date] | [Date] |

### 4.3 Open Questions We Are Actively Investigating

- [e.g. What is our AI system's performance for [demographic group] that is underrepresented in our training data?]
- [e.g. How does our fraud detection model behave during economic conditions not represented in its training period?]
- [e.g. What is the cumulative effect of [vendor]'s model updates over the last 24 months on our outputs?]

### 4.4 Self-Assessment Honesty Check

Before publishing this disclosure, the accountable executive confirms:

- [ ] Section 4 was drafted with input from technical staff, not only legal/comms teams
- [ ] Known limitations were not omitted because they are embarrassing
- [ ] The limitations in Section 4.1 have been shared internally with the board or risk committee
- [ ] This disclosure will be updated if a material new limitation is discovered before the next review date

---

## Publication & Version Control

| Field | Value |
|-------|-------|
| Published at | [URL — company website / GitHub / annual report] |
| Format | Markdown / PDF / HTML |
| Version history | [Link to previous versions] |
| Framework version | ai-governance-disclosure v1.0 |
| Template used | [Link to this template on GitHub] |

---

*This disclosure was produced using the open-source `ai-governance-disclosure` framework. To access templates, evidence requirements, and worked examples, visit: https://github.com/SamsonOluwaseun/ai_governance_framework*
