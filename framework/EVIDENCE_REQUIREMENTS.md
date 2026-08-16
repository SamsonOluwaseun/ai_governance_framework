# Evidence Requirements
## What Proof Must Accompany Each Section

> The disclosure template is the statement. Evidence requirements are what make it verifiable.
> Evidence does not need to be published. It must exist internally and be available for audit.
> Where evidence cannot be produced, the reason must be stated in Section 4.

---

## Section 1 — AI Systems in Production

| Requirement | Description | Frequency | Acceptable Form |
|------------|-------------|-----------|----------------|
| **System inventory audit** | Complete list of all AI systems in production, including third-party integrations | Every 6 months | Internal register, signed by CTO / CISO |
| **Data flow diagrams** | How data moves from source through AI system to output | At deployment + when changed | Architecture diagram, DFD |
| **DPIA register** | Data Protection Impact Assessment for each system processing personal data | At deployment + annually | DPIA document signed by DPO |
| **Vendor contracts** | Evidence of contractual AI risk protections with third-party model providers | Current | Contract clauses or summary |
| **Model cards** | For in-house models: training data description, performance benchmarks, known limitations | At deployment + major updates | Model card document |

**Minimum bar for Section 1:** If you cannot produce a complete system inventory, you cannot make this disclosure. Section 1 is the foundation.

---

## Section 2 — Active Failure Mode Monitoring

| Requirement | Description | Frequency | Acceptable Form |
|------------|-------------|-----------|----------------|
| **Monitoring dashboard / logs** | Evidence that automated monitoring is running | Rolling 30-day export | Dashboard screenshot, log export |
| **Bias audit results** | Statistical analysis of output disparity across protected characteristics | At minimum annually; more frequently for High-risk systems | Audit report, statistical summary |
| **Incident register** | Log of all AI-related incidents, near-misses, and anomalies | Maintained continuously; reviewed quarterly | Register with dates, descriptions, resolutions |
| **Model performance report** | Accuracy, precision, recall (or equivalent) vs. deployment baseline | Monthly for High-risk; quarterly for Medium | Performance report |
| **Human review sample records** | Evidence that sampled human review of AI outputs is occurring at stated rate | Continuously | Review log, sample records |
| **Vendor change notification records** | Evidence of how third-party model updates are tracked | Continuously | Notification log, version control |

**Minimum bar for Section 2:** An incident register with zero entries and no monitoring logs is not evidence of good performance — it is evidence of absent monitoring. State which monitoring is not yet in place in Section 4.

---

## Section 3 — Human Escalation & Override Pathways

| Requirement | Description | Frequency | Acceptable Form |
|------------|-------------|-----------|----------------|
| **Escalation test records** | Evidence that escalation procedures have been tested end-to-end | Every 6 months | Test report, scenario exercise notes |
| **Override log** | Record of every time a human overrode or halted an AI system | Continuously | Log with date, system, reason, outcome |
| **Named contacts — verified current** | Confirmation that the individuals named as accountable are still in role | At each disclosure | Sign-off from named individuals |
| **Fallback process documentation** | What happens when AI system is taken offline — manual process description | At deployment | Process document |
| **Individual challenge procedure** | How an individual can request human review of an AI-influenced decision about them | At deployment; reviewed annually | Published procedure |

**Minimum bar for Section 3:** Untested escalation paths are the same as having no escalation path. Testing records are non-negotiable.

---

## Section 4 — Known Unknowns & Transparency Limits

| Requirement | Description | Frequency | Acceptable Form |
|------------|-------------|-----------|----------------|
| **Third-party audit gap register** | List of AI systems the organisation cannot fully audit and why | At each disclosure | Internal register |
| **Technical review of Section 4** | Confirmation that Section 4 content was reviewed by technical staff, not only legal or comms | At each disclosure | Named technical reviewer sign-off |
| **Board / risk committee minutes** | Evidence that known limitations were reported to governing body | Annually | Redacted board minutes or committee report |
| **Rejected use case log** | Record of AI applications that were evaluated and not deployed | Maintained continuously | Decision log |

**Minimum bar for Section 4:** A Section 4 that contains no limitations is not evidence of a perfect AI programme — it is evidence of an incomplete disclosure. Every organisation has things it does not yet know about its AI systems. The question is whether it is willing to say so.

---

## Evidence Grading

When external parties (auditors, regulators, journalists) assess this disclosure, they will apply the following informal grading:

| Grade | Evidence State | Interpretation |
|-------|--------------|----------------|
| **Verified** | Evidence is complete, current, and independently reviewed | Disclosure is substantiated |
| **Self-attested** | Evidence exists but has not been independently reviewed | Disclosure is made in good faith |
| **Incomplete** | Evidence exists for some but not all claims | Disclosure is partially substantiated |
| **Absent** | Required evidence cannot be produced | Disclosure should not be published in this state |

If you are in the **Absent** category for any section, do not publish the disclosure until the gap is addressed. Use the time to build the evidence, then publish. A late honest disclosure is better than an early unsubstantiated one.

---

## Practical Guidance: Starting From Zero

If your organisation has not previously conducted formal AI governance and you are building evidence from scratch:

**Month 1:** Build the system inventory. Talk to every team that uses AI tools.
**Month 2:** Run an initial bias audit on your highest-risk system. Create the incident register.
**Month 3:** Document and test one escalation path end-to-end.
**Month 4:** Write Section 4 honestly — state what you do not yet have.
**Month 5:** Circulate for internal review. Get technical sign-off on Section 4.
**Month 6:** Publish.

Publishing six months from now with a genuine Section 4 is more credible than publishing today with a polished but hollow disclosure.
