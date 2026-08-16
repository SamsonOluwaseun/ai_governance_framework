# AI Risk Disclosure Statement — Health & Life Sciences
## [Organisation Name] | [Quarter/Year]

> **Sector context:** Health AI is subject to the MHRA (medical device regulation for clinical AI), CQC (Care Quality Commission oversight), NHS DSPT, NHS AI Lab principles, UK GDPR / Data Protection Act 2018 with health data as Special Category, Caldicott Principles, NHS Records Management Code of Practice, and the EU AI Act (high-risk: medical diagnosis support). Clinical AI systems are effectively medical devices under UK MDR 2002.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Executive** | [Chief Medical Officer / Medical Director / CIO — named individual] |
| **Caldicott Guardian** | [Named — statutory role] |
| **SIRO** | [Senior Information Risk Owner — named] |
| **Review Body** | [Clinical Governance Committee / Board Safety & Quality Committee] |
| **Date of Sign-off** | [DD Month YYYY] |
| **Next Review Due** | [Maximum 12 months — or within 30 days of a patient safety incident involving AI] |

**Signature (Accountable Executive):** _____________________________ **Date:** _____________
**Signature (Caldicott Guardian):** _____________________________ **Date:** _____________

---

## Section 1 — AI Systems in Production

### 1.1 AI System Inventory

| System | Clinical Purpose | Patient Data Processed | Decision Type | MHRA Classification | DSPT Assessed? |
|--------|----------------|----------------------|---------------|--------------------|--------------------|
| [Radiology AI — chest X-ray] | Flags potential abnormalities for radiologist review | Imaging data, patient demographics | AI-assisted — radiologist confirms all findings | Class IIa Medical Device | Yes / No |
| [Clinical triage tool] | Prioritises incoming referrals by urgency | Referral letter, clinical codes, demographics | Human decision — AI provides priority score | [Classification] | Yes / No |
| [Sepsis early warning] | Alerts clinical staff to deteriorating patients | Vital signs, lab results, medications | Alert to clinician — clinician decides response | Class IIb Medical Device | Yes / No |
| [Documentation AI] | Assists clinicians in drafting clinical notes | Consultation audio/transcript, patient record | Draft only — clinician reviews and signs | Standard AI | Yes / No |
| [Diagnostic coding AI] | Suggests ICD-10 / OPCS-4 codes for clinical episodes | Clinical notes, discharge summaries | Suggested — clinical coder confirms | Standard AI | Yes / No |

### 1.2 Patient Safety Classification

| System | Human Always Confirms Before Clinical Action? | If No — What Safeguards? | Patient Opt-Out Available? |
|--------|----------------------------------------------|------------------------|--------------------------|
| [Radiology AI] | Yes — radiologist signs all reports | — | N/A — radiologist review is standard care |
| [Sepsis alert] | Yes — clinician decides response | Alert cannot be silenced without acknowledgement | N/A |
| [Triage tool] | Yes | | Yes / No |

### 1.3 Special Category Data (UK GDPR Article 9)

Health data is Special Category data. For each system, state:

| System | Legal Basis (Art 6) | Special Category Basis (Art 9) | DPIA Status |
|--------|--------------------|-----------------------------|------------|
| [System A] | Art 6(1)(e) — Public Task | Art 9(2)(h) — Healthcare provision | Completed [Date] |

**Evidence required:** MHRA registration / technical file for medical device AI. DPIA register. DSPT submission evidence. Caldicott Guardian sign-off records.

---

## Section 2 — Active Failure Mode Monitoring

### 2.1 Health-Specific Failure Modes

| Failure Mode | Patient Safety Risk | Detection | Threshold | Response |
|-------------|--------------------|-----------|-----------|---------| 
| **False negative — missed diagnosis** | HIGH — patient harm from missed condition | Audit of AI-only reads vs radiologist review; outcome tracking | Any confirmed missed critical finding | Immediate clinical review; MHRA report if device |
| **Demographic performance disparity** | HIGH — health inequity | Performance stratified by age, sex, ethnicity | >5% performance gap on protected characteristic | Immediate investigation; consider suspension of AI-alone pathways |
| **Clinical note AI fabrication** | HIGH — incorrect clinical record | Clinical note review process; discrepancy alerts | Any confirmed fabricated clinical content | System halt; MHRA report; patient record correction |
| **Sepsis alert fatigue** | MEDIUM — alert ignored due to volume | Alert acknowledgement rate; time-to-response | Alert acknowledgement rate falls below [X]% | Threshold review; clinical workflow adjustment |
| **Coding AI incorrect codes** | MEDIUM — wrong tariff; wrong statistics | Random sample audit by clinical coders | Error rate >5% on sampled records | Increased human review; retrain |
| **Vendor model update changes clinical outputs** | HIGH — unexpected behaviour change | Output distribution monitoring; version tracking | Any statistically significant output distribution change | Immediate notification to clinical lead; suspend if patient safety risk |

### 2.2 MHRA Adverse Event Reporting

| Category | Our Threshold for Reporting | Reported in Last 12 Months |
|---------|----------------------------|--------------------------|
| Serious incident involving AI medical device | Per MHRA guidance — immediate | [X] / None |
| Near-miss involving AI medical device | Internal register; MHRA if pattern emerges | [X] |

**Evidence required:** Clinical audit records. Performance stratification reports. MHRA correspondence. Alert fatigue metrics.

---

## Section 3 — Human Escalation & Override Pathways

### 3.1 Health-Specific Escalation Map

| Trigger | Escalation Path | Time Limit | Reporting Obligation |
|---------|----------------|-----------|---------------------|
| AI system implicated in patient harm | Clinical Lead → Medical Director → CEO → Board | Immediate to Clinical Lead; Serious Incident process | MHRA (if medical device); CQC; NHS England; NHS Resolution |
| AI outputs suspected to be biased against patient group | Clinical Lead → CMO → Patient Safety Board | 24 hours | Internal SI; external if pattern confirmed |
| AI documentation tool produces fabricated clinical content | System halted by [Role] | Immediate | Internal investigation; MHRA if medical device; patient record review |
| Individual patient challenges AI-influenced clinical decision | Clinical team → Patient Safety | Acknowledged same day | PALs referral available |
| CQC or NHS England enquiry about AI system | Legal → CMO → CEO | Immediate | Board notification |

### 3.2 Clinical Override Commitment

For every AI system in clinical use:

**No AI system will prevent a clinician from overriding its output.** Clinical professional judgement is always the final decision in patient care. AI systems provide information to clinicians — they do not replace clinical decision-making.

| System | Override Mechanism | Override Logged? | Override Rate (last quarter) |
|--------|------------------|-----------------|----------------------------|
| [Radiology AI] | Radiologist signs different conclusion in RIS | Yes | [X]% |
| [Triage tool] | Clinician assigns different priority | Yes | [X]% |

**Evidence required:** Escalation test records. Patient safety incident register. CQC registration evidence. Override rate data. Clinical override policy.

---

## Section 4 — Known Unknowns & Transparency Limits

### 4.1 What We Cannot Currently Audit

| Limitation | Patient Safety Implication | What We Are Doing |
|-----------|--------------------------|-----------------|
| [AI model performance on our local patient population] | Model trained on data from [different population]. May perform differently for [local demographic]. | Local validation study underway. Results expected [date]. Increased human oversight until complete. |
| [Vendor model internals] | We cannot inspect the weights or training data of [vendor] model. | Contractual audit rights sought. Performance benchmarking against our population quarterly. |
| [Long-term outcome data] | We have not yet tracked whether AI-flagged cases have better outcomes than non-AI-flagged cases over >12 months. | Outcomes study initiated [date]. Report expected [date]. |

### 4.2 What We Have Decided NOT to Deploy

| Use Case | Clinical / Ethical Reason | Decision Body | Date |
|---------|--------------------------|--------------|------|
| [AI diagnosis without radiologist confirmation] | Insufficient evidence of safety equivalence; patient safety requirement for human sign-off | Clinical Governance Committee | [Date] |
| [AI prescribing recommendation without pharmacist review] | Medication safety requires professional sign-off; liability; patient safety | CMO | [Date] |
| [Predictive risk scoring used for resource allocation without clinical review] | Clinical and ethical concern about AI determining care access | Ethics Committee | [Date] |

**Evidence required:** Local validation study protocols and results. Ethics committee minutes. Clinical Governance Board minutes on rejected use cases.
