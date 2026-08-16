# AI Risk Disclosure Statement
## NovaPay Financial Ltd
### Q3 2026 | Version 1.2 | Classification: Public

> ⚠️ **WORKED EXAMPLE — Fictional Organisation**
> NovaPay Financial Ltd does not exist. This is a demonstration of a completed disclosure using the ai-governance-disclosure framework.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Executive** | Sarah Okonkwo, Chief Risk Officer |
| **Review Body** | Board Risk Committee |
| **Date of Sign-off** | 1 August 2026 |
| **Next Review Due** | 1 August 2027 |
| **Regulatory Framework** | FCA Consumer Duty / EU AI Act / Basel III Model Risk |

**Signature:** *S. Okonkwo* **Date:** 01/08/2026

---

## Section 1 — AI Systems in Production

### 1.1 AI System Inventory

| System | What It Does | Data Touched | Decision Type | Regulatory Classification | Consumer-Facing? |
|--------|-------------|-------------|---------------|--------------------------|-----------------|
| CreditSense v3.1 (in-house) | Assesses creditworthiness for personal loans £1k–£50k | Credit bureau data, bank transaction history, income verification, application data | Automated approval for applications scoring >720; human underwriter review for 640–720; decline automated below 640 — human escalation on request | EU AI Act High-Risk: credit scoring; FCA Consumer Duty | Yes |
| FraudGuard Pro (Featurespace) | Detects fraudulent transactions in real-time on current accounts | Transaction data, device fingerprint, geolocation, behavioural biometrics | Automated block for high-confidence fraud (>98% score); human review queue for 85–98% | High-Risk: fraud detection | Yes |
| AML Monitor v2 (NICE Actimize) | Monitors transactions for money laundering patterns | Transaction history, counterparty data, customer profile, network relationships | Generates alert for human compliance officer review — never automated action | Regulatory requirement (POCA 2002, MLR 2017) | No |
| Nova Assist (Microsoft Azure OpenAI) | Handles approximately 40% of first-line customer service queries via web chat | Conversation content, account read data (balance, recent transactions — read-only, no write access) | Provides information and routes complex cases; cannot initiate transactions or account changes | Standard AI — no consequential decisions | Yes |

### 1.2 Consumer Duty AI Obligations

| System | Outcome Monitored | Vulnerability Check? | Explanation Available? | Override on Request? |
|--------|------------------|---------------------|----------------------|---------------------|
| CreditSense v3.1 | Approval rates and interest rates by age, ethnicity, gender, disability | Yes — vulnerability flag in application journey; enhanced review for flagged cases | Yes — letter in plain English within 5 working days explaining top 3 factors | Yes — human underwriter review requested via 0800 number or branch |
| FraudGuard Pro | False positive rate by customer segment; time to resolution for incorrectly blocked transactions | Yes — vulnerability flag checked before automated block on accounts with disability flag | Yes — SMS explains block reason; full explanation available on request | Yes — call 0800 number; resolution target 2 hours |

### 1.3 Third-Party AI Dependencies

| Dependency | Provider | Use | Can We Audit? | AI Risk Protections in Contract? |
|-----------|---------|-----|--------------|----------------------------------|
| FraudGuard Pro model | Featurespace | Real-time fraud detection scoring | Partial — we receive model cards and performance reports; we cannot inspect weights | Yes — contractual right to quarterly performance report, 30-day notice of major model updates, and independent audit right |
| AML Monitor algorithms | NICE Actimize | Transaction monitoring rules and ML | Partial — rule documentation provided; ML components have model card only | Yes — annual performance review; regulatory change notification within 10 days |
| Azure OpenAI (GPT-4o) | Microsoft / OpenAI | Nova Assist customer chat | No — we cannot inspect the base model | Yes — data processing agreement; UK data residency; no training on our data; version change notification |
| Experian bureau score | Experian | Input to CreditSense | No — black-box bureau model | No audit access — standard bureau terms; we validate output distribution quarterly |

---

## Section 2 — Active Failure Mode Monitoring

### 2.1 Finance-Specific Failure Modes Monitored

| Failure Mode | Detection Method | Threshold | Frequency | Last Review | Current Status |
|-------------|-----------------|-----------|-----------|------------|---------------|
| CreditSense model drift | Population Stability Index (PSI) on input features; Gini coefficient on outputs vs validation | PSI >0.2 on key features; Gini drop >8 points | Monthly | 15 July 2026 | 🟢 Stable — PSI 0.12; Gini 68.2 vs 69.1 baseline |
| Disparate impact — lending | Disparate impact ratio by ethnicity, age, disability, sex | <0.8 ratio triggers investigation | Quarterly | 30 June 2026 | 🟡 Under review — see incident table |
| FraudGuard false positive spike | FPR dashboard; customer complaint rate re blocked transactions | >7% increase in FPR vs 30-day baseline | Daily | 2 August 2026 | 🟢 FPR 2.1% — within normal range |
| Nova Assist factual error | Random 5% sample review by Quality team; complaint tagging | Any confirmed factually incorrect financial information | Weekly sample | 28 July 2026 | 🟢 Last error rate: 0.3% on sampled conversations |
| Experian bureau score distribution change | Monthly distribution comparison vs prior 12 months | >10% shift in score distribution | Monthly | 1 July 2026 | 🟢 Stable |
| Azure OpenAI model version change | Azure changelog monitoring; automated output comparison on test set | Any unexplained output change >3% on benchmark | Continuous | 2 August 2026 | 🟢 No unannounced changes |

### 2.2 Incident Register — Last 12 Months

| Date | System | Nature | Customer Impact | Resolution | Lesson Applied |
|------|--------|--------|----------------|-----------|---------------|
| 14 April 2026 | CreditSense v3.1 | Disparate impact identified: customers aged 18-24 approved at 12% lower rate than model expected given credit profile | Approximately 340 customers in Q1 may have been declined where model predicted approval | Investigation ongoing. Human review of all Q1 18-24 declines underway. Model recalibration planned for Q4. | Age band monitoring added to weekly dashboard. Model recalibration to address age calibration gap. |
| 3 February 2026 | FraudGuard Pro | Featurespace applied model update without 30-day notice; FPR increased from 2.1% to 4.8% for 11 days | Approximately 890 customers had legitimate transactions temporarily blocked | Featurespace acknowledged contractual breach; model rolled back within 11 days; affected customers refunded any charges incurred | Contractual escalation completed. Version pinning requirement added to contract renewal. |
| 1 November 2025 | Nova Assist | Product knowledge cutoff meant chat AI provided incorrect fee information for a product launched October 2025 | Approximately 120 customers received incorrect fee quote | Knowledge update deployed within 72 hours; affected customers proactively contacted | Knowledge update SLA reduced from 30 days to 7 days for fee/rate changes |

---

## Section 3 — Human Escalation & Override Pathways

### 3.1 Finance-Specific Escalation Map

| Trigger | Escalation Path | Time Limit | Ultimate Authority |
|---------|----------------|-----------|-------------------|
| CreditSense Gini drops >10% | Model Risk → CRO (Sarah Okonkwo) → Board Risk Committee | CRO within 48 hours; BRC at next meeting (max 5 days) | CRO with Board sign-off for any system change |
| FraudGuard FPR spikes >15% above baseline | Fraud Operations → Director of Fraud (Marcus Webb) → CTO → CRO | Director within 4 hours; CTO within 8 hours | CRO; can direct immediate model rollback |
| Consumer Duty complaint — AI decision | Customer Relations → Senior Manager (Ben Osei, SMF Consumer Duty) | Acknowledged within 24 hours; FCA timeframes for resolution | Named SM&CR holder: Ben Osei |
| FCA investigation references AI system | Legal → CRO → CEO (Amara Diallo) → Board | Immediate to CRO and Legal | CEO and Board |
| AML model produces zero alerts >24 hours | Compliance → MLRO (Ruth Farrington) | MLRO within 4 hours | MLRO; authority to halt all new account activity if required |

### 3.2 SM&CR Accountability

| Scope | Senior Manager | SMF | SoR Reference |
|-------|--------------|-----|--------------|
| AI model risk — all systems | Sarah Okonkwo, CRO | SMF4 | Section 3.2: "Oversight of model risk including AI systems" |
| Consumer-facing AI — Consumer Duty | Ben Osei, Chief Customer Officer | SMF designate | Section 4.1: "Consumer outcomes including AI-mediated decisions" |
| AML / financial crime AI | Ruth Farrington, MLRO | SMF17 | Section 2.3: "Financial crime systems and controls" |

### 3.3 Consumer Rights

**To request human review of a credit decision:** Call 0800 XXX XXXX or visit any branch. Human underwriter review completed within 5 working days. No charge.

**To request human review of a fraud block:** Call 0800 XXX XXXX. Target resolution: 2 hours. We aim to restore access before close of business on the day of contact.

**Override rate (AI decision reversed by human review):** 18% of challenged credit decisions were approved on human review in Q2 2026. 31% of fraud blocks were reversed within 2 hours.

---

## Section 4 — Known Unknowns & Transparency Limits

### 4.1 What We Cannot Currently Audit

| Limitation | Nature | Customer Risk | What We Are Doing | Target |
|-----------|--------|-------------|-----------------|--------|
| Experian bureau model | Experian's scoring model is a black box. We use it as an input to CreditSense but cannot inspect its weights, training data, or demographic performance. | Customers may be disadvantaged by biases in the bureau model that we cannot detect or correct for. | Quarterly benchmarking of bureau output distribution by demographic proxy. Contractual escalation underway for enhanced transparency. Legal advice on Experian's GDPR obligations to us as controller. | Q1 2027 — renegotiate bureau contract; evaluate alternative bureau |
| CreditSense performance during unemployment shock | Our model was trained on data from 2016–2024, a period without a significant UK unemployment spike. Model behaviour in a >7% unemployment scenario is uncertain. | In a rapid economic downturn, model may underperform significantly. Customers who are creditworthy may be declined; model may also be too lenient in ways that harm them. | Annual stress test against unemployment scenarios. Conservative LGD overlay applied during macro uncertainty. Board-level review if unemployment rises >0.5% in a quarter. | Ongoing — addressed in annual model review |
| Age calibration gap (active) | Q1 2026 incident revealed CreditSense has a calibration gap for 18-24 applicants. Root cause under investigation. We do not yet fully understand why this age group is approved at lower rates than the model predicted. | 18-24 customers may have been declined or offered higher rates than they should have been. | All Q1 18-24 declines under human review. Recalibration planned. FCA notified of self-identified concern. | Q4 2026 recalibration; Q1 2027 post-remediation audit |
| Nova Assist long-term conversation effects | We do not have data on whether regular use of AI customer service affects customers' financial decision-making or financial capability over time. | Unknown. | External research partnership with [University] on digital financial capability. 18-month study starting Q4 2026. | Report H1 2028 |

### 4.2 What We Have Decided NOT to Deploy

| Use Case | Reason | Decision Body | Date |
|---------|--------|--------------|------|
| Fully automated credit decisions above £25,000 with no human review | Consumer Duty proportionality; FCA expectation of meaningful human oversight at higher lending amounts; our own view that loan amounts above this threshold warrant human judgment | Board Risk Committee | March 2025 |
| Emotion detection / voice stress analysis in customer calls | Accuracy evidence insufficient; significant demographic performance gaps in available products; disproportionate to legitimate aim | Ethics Review Panel | September 2024 |
| Social media data as credit input | ICO guidance uncertainty; consumer expectation mismatch; insufficient predictive evidence to justify privacy cost | CRO | January 2026 |

### 4.3 Honesty Check

- ✅ Section 4 drafted with input from Model Risk team, not only Legal and Comms
- ✅ Age calibration gap disclosed even though investigation is ongoing and not yet resolved
- ✅ Board Risk Committee received a version of Section 4 content at its July 2026 meeting (minutes reference: BRC/2026/07/Item4)
- ✅ This disclosure will be updated if a material new limitation is discovered before the next review date

---

*This disclosure was produced using the open-source `ai-governance-disclosure` framework v1.0*
*Template: https://github.com/SamsonOluwaseun/ai_governance_framework/blob/main/templates/finance/disclosure_template.md*
*NovaPay Financial Ltd is a fictional organisation created for demonstration purposes.*
