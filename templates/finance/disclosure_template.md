# AI Risk Disclosure Statement — Finance & Banking
## [Organisation Name] | [Quarter/Year]

> **Sector context:** Finance and banking AI deployments are subject to the FCA's AI framework, the Bank of England / PRA supervisory expectations, EU AI Act (high-risk: credit scoring, fraud detection), Basel III model risk management guidance, and the Consumer Duty (fair treatment obligations). This template incorporates those obligations.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Executive** | [Chief Risk Officer / CTO / CEO — named individual] |
| **Review Body** | [Board Risk Committee / Model Risk Committee] |
| **Date of Sign-off** | [DD Month YYYY] |
| **Next Review Due** | [Maximum 12 months] |
| **Regulatory Framework** | FCA AI Principles / EU AI Act / Basel Model Risk |

**Signature:** _____________________________ **Date:** _____________

---

## Section 1 — AI Systems in Production

### 1.1 AI System Inventory

| System | What It Does | Data Touched | Decision Type | Regulatory Classification | Consumer-Facing? |
|--------|-------------|-------------|---------------|--------------------------|-----------------|
| [Credit scoring model] | Assesses creditworthiness for [product] | Credit history, income, bureau data | Automated (within policy bands) / Human review above £[X] | EU AI Act High-Risk: Credit scoring | Yes |
| [Fraud detection] | Flags suspicious transactions in real-time | Transaction data, device fingerprint, behavioural biometrics | Automated block / Human review | EU AI Act High-Risk: Fraud | Yes |
| [AML / transaction monitoring] | Detects money laundering patterns | Transaction history, customer profile, network | Generates alerts for human review | Regulatory requirement | No |
| [Customer service LLM] | Handles [X]% of first-line customer queries | Conversation history, account data (read-only) | Recommends; human agent confirms | Standard AI | Yes |
| [Market risk model] | Estimates VaR and stress test exposures | Trading positions, market data | Informs human decision; board-level override available | Model risk — IRB | No |

### 1.2 Consumer Duty AI Obligations (FCA)

For each consumer-facing AI system, confirm:

| System | Outcome Monitored | Vulnerability Check? | Explanation Available to Consumer? | Override on Request? |
|--------|------------------|---------------------|-----------------------------------|---------------------|
| [Credit scoring] | Fair lending outcomes by demographic | Yes / No | Yes / No — [format] | Yes / No |
| [Fraud detection] | False positive rate by customer segment | Yes / No | Yes / No | Yes / No |

### 1.3 Model Risk Classification (Basel / PRA)

| Model | Tier | Last Validation Date | Validator (Internal / External) |
|-------|------|---------------------|--------------------------------|
| [Credit model] | [1 / 2 / 3] | [Date] | [Internal Model Validation / External audit firm] |

**Evidence required:** Model inventory (SR 11-7 / SS1/23 compliant). DPIA register. Consumer outcome monitoring reports. Model validation records.

---

## Section 2 — Active Failure Mode Monitoring

### 2.1 Finance-Specific Failure Modes

| Failure Mode | What It Looks Like | Detection | Threshold | Frequency |
|-------------|-------------------|-----------|-----------|-----------|
| **Credit model drift** | Approval rates diverge from expected given macroeconomic conditions | Gini coefficient, PSI monitoring | PSI > 0.2 triggers review | Monthly |
| **Disparate impact in lending** | Protected characteristic groups systematically disadvantaged | Disparate impact ratio by ethnicity, gender, age | <0.8 ratio triggers escalation | Quarterly |
| **Fraud model False Positive Rate spike** | Legitimate customers declined at abnormal rate | FPR dashboard | >5% increase vs 30-day baseline | Daily |
| **AML threshold manipulation** | Structured transactions designed to evade monitoring | Pattern detection on transaction spacing | Rules-based alert | Real-time |
| **LLM hallucination — financial advice** | AI provides incorrect product information | Random sampling + NLP accuracy check | Any confirmed financial mis-statement | Weekly sample review |
| **Market model VaR breach** | Actual P&L loss exceeds VaR estimate | Daily P&L vs. VaR comparison | [X] consecutive breaches | Daily |
| **Third-party model silent update** | Vendor updates model; outputs change without notification | A/B monitoring, version tracking | Any unexplained output change >2% | Continuous |

### 2.2 Incident Register Summary

| Period | AI-Related Incidents | High-Severity | Consumer Impact | Regulator Notified |
|--------|---------------------|--------------|-----------------|-------------------|
| [Last 12 months] | [X] | [X] | [X customers affected] | [Yes/No — reason] |

**Evidence required:** Model monitoring reports (last 30 days). Disparate impact analysis (last quarter). Incident register. AML alert accuracy reports.

---

## Section 3 — Human Escalation & Override Pathways

### 3.1 Finance-Specific Escalation Map

| Trigger | Escalation Path | Time Limit | Ultimate Authority |
|---------|----------------|-----------|-------------------|
| Credit model Gini drops >10% | Model Risk → CRO → Board Risk Committee | 48 hours to CRO; 5 days to Board | CRO |
| Fraud FPR spikes >10% | Operations → Fraud Director → CTO → CRO | 4 hours to Director; 24 hours to CTO | CRO with Board notification |
| Consumer complains AI decision was unfair | Customer Relations → Senior Manager (SM&CR) | Acknowledged within 24 hours; resolved within FCA timelines | Named SM&CR holder |
| Regulatory investigation references AI system | Legal → CRO → CEO → Board | Immediate notification to CRO and Legal | CEO / Board |
| AML model produces zero alerts for >48 hours | Compliance → MLRO | 4 hours | MLRO |

### 3.2 SM&CR Accountability (UK)

Under the Senior Managers and Certification Regime, the following Senior Manager holds accountability for AI systems:

| Scope | Senior Manager | SMF Role | Statement of Responsibilities Reference |
|-------|---------------|----------|---------------------------------------|
| AI model risk | [Name] | [SMF e.g. SMF4 CEO / SMF7 Group Entity Senior Manager] | [Section X of SoR] |
| Consumer-facing AI | [Name] | [SMF] | [Section X of SoR] |

### 3.3 Consumer Right to Explanation

Any consumer who receives an adverse AI-influenced decision has the right to:
1. Request a human review within [X] working days
2. Receive an explanation of the factors that influenced the decision
3. Have their case re-assessed by a human if they provide new information

**Process for requesting review:** [URL / phone number / branch]
**Average human review completion time:** [X] working days
**Override rate (AI decision reversed by human):** [X]%

**Evidence required:** Escalation test records. SM&CR SoR references. Consumer challenge log. Override rate data.

---

## Section 4 — Known Unknowns & Transparency Limits

### 4.1 What We Cannot Currently Audit

| Limitation | Nature | Impact | Mitigation | Resolution Target |
|-----------|--------|--------|-----------|-----------------|
| [Vendor credit bureau model] | We use [bureau name]'s AI scoring model. We cannot inspect its weights, training data, or demographic performance. | Our credit decisions partly depend on a model we cannot fully validate. | Contractual audit rights; independent performance benchmarking; disparate impact monitoring on bureau outputs. | [Date or "ongoing contractual negotiation"] |
| [LLM knowledge cutoff] | Our customer service LLM was trained on data up to [date]. It may not know about products launched after that date. | Customers may receive outdated information. | Human escalation for product-specific queries; monthly knowledge refresh schedule. | LLM updated [frequency] |
| [Macroeconomic regime change] | Our credit model was trained on data from [years]. It has not experienced [specific economic condition]. | Model may underperform in conditions outside its training distribution. | Stress testing against [scenario]; conservative overlays during regime change periods. | Ongoing — addressed in annual model review |

### 4.2 Open Regulatory Questions

| Question | Relevant Regulation | Our Current Position | When We Expect Clarity |
|---------|--------------------|--------------------|----------------------|
| [How does Consumer Duty apply to fully automated credit decisions?] | FCA Consumer Duty | [Our interpretation] | [Expected FCA guidance date] |
| [Does our fraud model require an EU AI Act conformity assessment?] | EU AI Act Article 9 | [Our interpretation] | [Seeking legal opinion by date] |

### 4.3 What We Have Decided NOT to Deploy

| Use Case | Reason | Decision Date |
|---------|--------|--------------|
| [Fully automated credit decisions above £X with no human review] | Consumer Duty and FCA guidance require meaningful human oversight at higher lending amounts | [Date] |
| [Emotion detection in customer calls] | Insufficient evidence of accuracy; significant bias risk; proportionality concern | [Date] |

**Evidence required:** Vendor audit gap register. Legal opinions on regulatory interpretation. Board/committee minutes referencing known limitations.
