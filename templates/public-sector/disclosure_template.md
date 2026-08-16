# AI Risk Disclosure Statement — Public Sector / Civil Service
## [Organisation Name / Department] | [Quarter/Year]

> **Sector context:** Public sector AI is subject to the UK Government AI Framework (Cabinet Office), the Civil Service Code, the Public Sector Equality Duty (Equality Act 2010), UK GDPR / DPA 2018, Freedom of Information Act 2000, Parliamentary accountability, and for health bodies: NHS DSPT and Caldicott. This template is designed for UK civil service and public sector bodies. An international public sector adaptation is available in this directory.
>
> **Civil Service specific requirement:** AI systems in government must be deployed with handover documentation sufficient for a new post-holder or a future AI agent to understand what the system does and what must not change. This is a governance requirement, not a technical nicety.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Civil Servant** | [Name, Grade (e.g. SCS1), Department] |
| **Minister Responsible** | [Minister name, Department] — *Note: ministerial accountability for departmental AI is a live governance question. State the ministerial line clearly.* |
| **Senior Responsible Owner (SRO)** | [Named individual for the AI programme] |
| **Review Body** | [Departmental Risk Board / Programme Board / Permanent Secretary] |
| **Date of Sign-off** | [DD Month YYYY] |
| **Parliamentary Scrutiny** | [Has this system been disclosed to the relevant Select Committee? Yes / No / Planned] |
| **FOI Status** | [Is this disclosure the response to an FOI request? Yes / No — published proactively] |

**Signature (Accountable Civil Servant):** _____________________________ **Date:** _____________

---

## Section 1 — AI Systems in Production

### 1.1 AI System Inventory

| System | What It Does | Which Citizens / Staff It Affects | Decision Type | Procurement Route | GDPR Lawful Basis | Equality Impact Assessed? |
|--------|-------------|--------------------------------|---------------|------------------|------------------|--------------------------|
| [Benefits eligibility checker] | Assesses eligibility for [benefit] | Citizens applying for [benefit] | Human-reviewed — AI generates recommendation | [G-Cloud / open tender / in-house] | Art 6(1)(c) — Legal obligation | Yes / No / In progress |
| [Document summarisation tool] | Summarises correspondence for case workers | Civil servants (internal) | Draft only — civil servant reviews | [Procurement route] | Art 6(1)(e) — Public task | N/A (no public-facing impact) |
| [Contact centre routing AI] | Routes citizen calls to correct team | Citizens contacting [department] | Automated routing | [Procurement route] | Art 6(1)(e) — Public task | Yes |
| [Fraud risk scoring] | Identifies potentially fraudulent claims | Citizens — adverse effect possible | Human review required before action | [Procurement route] | Art 6(1)(c) — Legal obligation | Yes — MANDATORY |

### 1.2 Algorithmic Transparency (UK Government Requirement)

Per the UK Government's Algorithmic Transparency Recording Standard (ATRS):

| System | ATRS Record Published? | ATRS Record URL | Last Updated |
|--------|----------------------|----------------|-------------|
| [System A] | Yes / No / In progress | [URL or N/A] | [Date] |

**Note:** All public-facing algorithmic decision-making systems in UK government should have an ATRS record published on GOV.UK. If a record does not exist, state why and the target date.

### 1.3 Civil Service Handover Documentation (ACCM Requirement)

For each AI system, a handover document must exist that allows a new civil servant or a future AI agent to understand:
- What the system does and why it was deployed
- What it must not be changed to do without ministerial / SRO approval
- What data it touches and the legal basis for that processing
- Who to contact if something goes wrong

| System | ACCM / Handover Document Exists? | Location | Last Updated |
|--------|--------------------------------|----------|-------------|
| [System A] | Yes / No | [SharePoint / GitHub / Document management system] | [Date] |

**Evidence required:** ATRS records. DPIA register. EIA (Equality Impact Assessment) records. ACCM / handover documents. Procurement records.

---

## Section 2 — Active Failure Mode Monitoring

### 2.1 Public Sector-Specific Failure Modes

| Failure Mode | Consequence | Detection | Threshold | Response |
|-------------|------------|-----------|-----------|----------|
| **Systematic bias in benefits decisions** | Citizens from protected groups denied entitlements | Equality monitoring by protected characteristic | Disparity ratio <0.8 for any protected group | Immediate suspension; ministerial notification; remediation |
| **AI providing legally incorrect information to citizens** | Citizens act on wrong information | Human review; complaints monitoring | Any confirmed legally incorrect output | Immediate correction; communication to affected citizens; legal review |
| **Automated decision made without legal authority** | Ultra vires act; legal challenge risk | Audit of automated vs. human-review decisions | Any fully automated consequential decision not authorised in legislation | Halt automated pathway; legal review; minister notification |
| **Data breach via AI system** | Breach of UK GDPR; citizen harm | SIEM monitoring; anomaly detection | Any unauthorised access or exfiltration | ICO notification within 72 hours; NCSC if significant |
| **AI system used beyond original ministerial approval** | Governance failure; accountability gap | Change control log review | Any material change in system function | SRO notification; potential ministerial re-approval required |
| **FOI / parliamentary question reveals undisclosed AI use** | Reputational damage; scrutiny | Media monitoring; PQ tracking | Any undisclosed system exposed externally | Immediate proactive disclosure; minister briefed |

### 2.2 Equality Duty Monitoring

The Public Sector Equality Duty requires active monitoring of AI impacts on protected characteristics:

| Characteristic | Monitored? | Method | Frequency | Last Review | Finding |
|---------------|-----------|--------|-----------|------------|---------|
| Age | Yes / No | | | | |
| Disability | Yes / No | | | | |
| Gender reassignment | Yes / No | | | | |
| Race / Ethnicity | Yes / No | | | | |
| Sex | Yes / No | | | | |
| [Other relevant characteristics] | | | | | |

**Evidence required:** Equality monitoring reports. Complaints data. Decision audit logs. PQ and FOI register related to AI.

---

## Section 3 — Human Escalation & Override Pathways

### 3.1 Civil Service Escalation Map

| Trigger | Escalation Path | Time Limit | Parliamentary Notification? |
|---------|----------------|-----------|---------------------------|
| AI system produces outcome that harms a citizen | Case worker → Team Leader → SRO → Permanent Secretary | SRO within 24 hours | Minister briefed; potential PQ response |
| AI system operates outside its approved scope | System halted by [Role] → SRO → Minister | Immediate | Yes — minister must be informed |
| Equality duty breach confirmed | SRO → Permanent Secretary → Minister | 24 hours to Perm Sec | Yes — potential Equality & Human Rights Commission notification |
| Data breach | SIRO → DPO → ICO (72 hours) | Immediate internal; ICO within 72 hours | Minister briefed; potential parliamentary statement |
| Select Committee requests information about AI system | Legal → Permanent Secretary | Immediate | Yes — parliamentary accountability |
| Citizen challenges AI-influenced decision about them | [Appeals process] → Independent review | Per statutory timescale for the decision type | N/A unless systemic |

### 3.2 Citizens' Right to Human Review

Any citizen who receives an adverse decision that was influenced by an AI system has the right to:

1. Be informed that AI was involved in the decision (transparency requirement)
2. Request a human review of the decision
3. Receive an explanation of the factors that influenced the AI output
4. Appeal through the standard appeals process for that decision type

**How citizens request human review:** [GOV.UK URL / phone / post]
**Average human review completion:** [X] working days

### 3.3 Ministerial Override Protocol

AI systems in government operate under ministerial authority. The minister responsible can direct:
- Suspension of any AI system pending review
- Requirement for increased human oversight
- Change to the scope of AI system operation

This authority is not delegated. Named minister: [Name, Role]

**Evidence required:** Escalation procedure documentation. Citizen appeal log. Ministerial correspondence on AI. Parliamentary Questions answered about AI.

---

## Section 4 — Known Unknowns & Transparency Limits

### 4.1 What We Cannot Currently Audit

| Limitation | Public Interest Implication | What We Are Doing | Timeline |
|-----------|---------------------------|-----------------|---------|
| [Commercial AI model used in public service] | Citizens are affected by decisions partly made by a commercial model we cannot fully inspect. Supplier claims [X] but we cannot independently verify. | Contractual audit rights. Independent evaluation by [body]. | [Date] |
| [Performance on underrepresented groups] | AI trained on historical data that may underrepresent [group]. Performance for this group is unknown. | Targeted evaluation underway. Increased human oversight for cases involving this group. | [Date] |
| [Impact of AI on staff discretion] | We do not yet know whether AI recommendations are reducing the effective discretion of frontline civil servants in ways that affect citizen outcomes. | Qualitative research with frontline staff. Policy review. | [Date] |

### 4.2 What We Have Decided NOT to Do (and Why)

| Action Considered | Reason Not Taken | Approving Body | Date |
|-----------------|-----------------|---------------|------|
| [Fully automated benefits decisions without human review] | Equality Act obligations; administrative law principles on fairness; ministerial policy decision that consequential decisions about citizens require human accountability | Minister / Permanent Secretary | [Date] |
| [AI-generated ministerial correspondence without review] | Ministerial accountability requirements; risk of factual error in legally binding communications | Perm Sec | [Date] |

### 4.3 AI System Sunset and Succession

Civil service AI governance must plan for the departure of the individuals who built and run the system:

| System | Handover Documentation Complete? | Named Successor if Lead Leaves? | Last Succession Test |
|--------|--------------------------------|--------------------------------|---------------------|
| [System A] | Yes / No | Yes ([Name]) / No | [Date] / Never |

*If handover documentation does not exist or is not up to date, this is a governance gap that must be addressed before this disclosure is published.*

**Evidence required:** ATRS records. Legal basis register. Ministerial correspondence. Handover documents for each system. Equality audit reports.
