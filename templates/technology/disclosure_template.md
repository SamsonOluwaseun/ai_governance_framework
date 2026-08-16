# AI Risk Disclosure Statement — Technology
## [Organisation Name] | [Quarter/Year]

> **Sector context:** Technology companies deploying AI face the EU AI Act (varies by use case and risk tier), DSA (Digital Services Act for platforms), FTC and CMA scrutiny on algorithmic behaviour, ICO guidance on automated decision-making, and specific obligations if deploying general-purpose AI models (EU AI Act Title VIII). If you are an AI developer (not just a deployer), additional transparency obligations apply under the EU AI Act.

---

## Accountability Block

| Field | Value |
|-------|-------|
| **Accountable Executive** | [CEO / CTO / Chief AI Officer — named] |
| **Review Body** | [Board / AI Safety Committee / Audit Committee] |
| **Date of Sign-off** | [DD Month YYYY] |
| **Next Review Due** | [Maximum 12 months — or 30 days after a significant model update] |
| **AI Developer or AI Deployer?** | Developer / Deployer / Both |

**Signature:** _____________________________ **Date:** _____________

---

## Section 1 — AI Systems in Production

| System | Purpose | Users Affected | Decision Type | EU AI Act Tier | Safety Tested? |
|--------|---------|---------------|---------------|----------------|---------------|
| [Content recommendation] | Surfaces content to users on [platform] | [X]M users | Automated — user can override via settings | Standard | Yes / No |
| [Content moderation AI] | Detects policy-violating content | All platform users | Automated removal / human review for appeals | High-risk (DSA) | Yes |
| [Developer coding assistant] | Assists developers writing code | [X] developers | Suggestion only — developer accepts/rejects | Standard | Yes |
| [Agentic AI — task automation] | Executes multi-step tasks on behalf of user | [X] users | Actions taken with user authorisation | HIGH — agentic systems require heightened disclosure | Yes |
| [LLM product] | General-purpose language model | [X] users | User-directed | GPAI obligations if >10^25 FLOPs training compute | Yes |

### 1.2 Agentic AI Specific Disclosure

If any AI system takes real-world actions (executes code, sends messages, modifies files, makes purchases) on behalf of users:

| System | What Actions Can It Take? | What Actions Are Explicitly Prohibited? | Human Confirmation Required For? | User Can Halt Immediately? |
|--------|--------------------------|---------------------------------------|--------------------------------|--------------------------|
| [Agentic system] | [List] | [List — must be explicit] | [List of high-stakes actions] | Yes — [how] |

### 1.3 ACCM for Shipped Products

For software products where AI has written, reviewed, or modified production code:

| Product / Repository | ACCM / .ai-context.json present? | Location | Last Updated |
|---------------------|----------------------------------|----------|-------------|
| [Product A] | Yes / No | [GitHub repo / internal] | [Date] |

---

## Section 2 — Active Failure Mode Monitoring

| Failure Mode | Risk | Detection | Threshold |
|-------------|------|-----------|-----------|
| **Recommendation amplification of harmful content** | Users exposed to escalating harmful material | Content distribution analysis; third-party audits | Any statistically significant amplification of [defined harmful categories] |
| **Agentic AI out-of-scope action** | AI takes action user did not authorise | Action logging; anomaly detection | Any action outside defined permission scope |
| **Coding assistant suggests insecure code** | Security vulnerabilities shipped to production | Security scan on accepted suggestions; CVE tracking | Any critical vulnerability traceable to AI suggestion |
| **LLM jailbreak / misuse** | System used for prohibited purposes | Red team; abuse monitoring | Abuse rate above [threshold] |
| **Model update breaks downstream integrations** | API users' products fail | Version monitoring; deprecation tracking | Any breaking change in production API |
| **Bias in moderation — disproportionate impact on protected groups** | Discriminatory enforcement | Moderation audit by language, topic, user profile | Disparity ratio <0.8 for protected groups |

---

## Section 3 — Human Escalation & Override Pathways

| Trigger | Escalation | User Right |
|---------|-----------|-----------|
| User's content incorrectly moderated | Content policy team → Appeals team → Human reviewer | Explicit right to appeal; response within [X] days |
| Agentic AI takes unintended action | User can immediately halt — [mechanism]; Engineering on-call | Full action log provided to user on request |
| Security vulnerability in AI-generated code | Security team → CTO → Public disclosure timeline | CVE disclosure within [X] days of confirmation |
| DSA significant incident | Trust & Safety → Legal → EU DSC notification | Per DSA obligations |

---

## Section 4 — Known Unknowns & Transparency Limits

| Limitation | User / Public Risk | Action |
|-----------|------------------|--------|
| [Emergent capabilities] | Our models may develop capabilities beyond their training objectives. We test for known harmful capabilities but cannot rule out novel emergent behaviour. | Ongoing red-teaming; third-party safety evaluations; participation in AI safety research |
| [Agentic multi-step interaction effects] | When multiple AI agents interact, behaviour may emerge that neither agent exhibits independently. | Multi-agent testing protocols; human-in-the-loop requirements for agent-agent interactions |
| [Training data heritage] | Our models were trained on data that may reflect historical biases. We cannot enumerate all potential biases present in the training corpus. | Ongoing bias evaluation; adversarial testing; model cards published at [URL] |
| [Long-term behavioural effects on users] | We do not have sufficient evidence about the long-term effects of AI-mediated content consumption on user wellbeing and beliefs. | External research partnerships; longitudinal studies; user wellbeing metrics |
