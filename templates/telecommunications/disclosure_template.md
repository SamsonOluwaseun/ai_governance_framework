# AI Risk Disclosure Statement — Telecommunications
## [Organisation Name] | [Quarter/Year]

> **Sector context:** Telecoms AI is subject to Ofcom regulatory requirements, Network and Information Systems (NIS) Regulations 2018 for critical infrastructure, GDPR for communications data, EU AI Act (high-risk: biometric categorisation; high-impact for network management), and the Telecommunications Security Act 2021.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Executive** | [CTO / CRO / CEO — named] |
| **Review Body** | [Board Technology Committee / Risk Committee] |
| **Date of Sign-off** | [DD Month YYYY] |
| **Next Review Due** | [Maximum 12 months] |

**Signature:** _____________________________ **Date:** _____________

---

## Section 1 — AI Systems in Production

| System | Purpose | Data Processed | Decision Type | Network Criticality | Ofcom Relevant? |
|--------|---------|---------------|---------------|--------------------|-----------------| 
| [Network traffic optimisation] | Routes traffic, manages capacity in real-time | Network telemetry, traffic patterns | Automated — human override available | CRITICAL | Yes — NIS |
| [Fraud / SIM swap detection] | Detects identity fraud and account takeover | Call records, device data, account history | Automated block with human review | HIGH | Yes |
| [Customer churn prediction] | Identifies customers likely to leave | Usage data, contract data, complaints | Informs retention offer — human decision | LOW | No |
| [Network fault prediction] | Predicts equipment failure before it occurs | Equipment telemetry, maintenance history | Alert to network operations team | HIGH | Yes — TSA 2021 |
| [Call centre AI assistant] | Handles customer queries in first instance | Call audio, account data | Resolves or escalates — customer can request human | LOW | No |

### 1.2 Critical National Infrastructure Obligations

Under the Telecommunications Security Act 2021 and NIS Regulations:

| Obligation | Compliance Status | Evidence |
|-----------|------------------|----------|
| AI systems affecting network security have security risk assessment | Yes / No / In progress | [Document reference] |
| Ofcom notified of significant AI-related network incidents | Yes / No — no incidents | Notification log |
| Supply chain security assessment for AI components | Yes / No / In progress | Assessment reference |

---

## Section 2 — Active Failure Mode Monitoring

| Failure Mode | Network / Customer Risk | Detection | Threshold |
|-------------|------------------------|-----------|-----------|
| **Network AI misconfiguration** | Service outage; potential cascade failure | Real-time performance monitoring; automated rollback | Any degradation >0.1% on core metrics |
| **Fraud AI false positives** | Legitimate customers blocked; service denial | Block overturn rate | Overturn rate >10% |
| **Adversarial attack on AI** | Network routing manipulated; service disruption | Anomaly detection on AI inputs | Any input distribution anomaly >3 sigma |
| **Vendor AI dependency failure** | If third-party AI fails, network management affected | Health checks; fallback mode testing | Third-party AI unavailable >5 minutes |
| **AI used for network surveillance beyond authorisation** | Privacy breach; regulatory breach | Access logs; DPO audit | Any processing beyond stated purpose |

---

## Section 3 — Human Escalation & Override Pathways

| Trigger | Escalation | Time |
|---------|-----------|------|
| Network AI causes service degradation | NOC → Network Director → CTO | Immediate; CEO within 1 hour if major outage |
| Fraud AI blocks legitimate customer segment | Fraud Director → CTO | 4 hours |
| NIS incident involving AI | CISO → CEO → Ofcom | Immediate; Ofcom within 72 hours |
| TSA security concern | CISO → Board | Immediate |

**Customer right to human contact:** Any customer who believes they have been incorrectly blocked, charged, or treated by an AI system can reach a human agent at [contact details]. Resolution within [X] working days.

---

## Section 4 — Known Unknowns & Transparency Limits

| Limitation | Risk | Action |
|-----------|------|--------|
| [Novel attack vectors on network AI] | Adversarial attacks on AI-managed network infrastructure may be more effective than attacks on rule-based systems | Red team exercises; NCSC engagement; bug bounty programme |
| [AI performance during unprecedented demand events] | Traffic surge scenarios not in training data | Stress testing at [X]x normal load; manual override rehearsals |
| [Third-party AI in network equipment] | We cannot fully audit AI in [vendor] equipment | Vendor audit requirements in procurement contracts; TSA compliance assessments |
