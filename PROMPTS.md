# AI Prompts

## Audit Summary Prompt (`POST /api/summary`)

**System:**
> You are a friendly, concise CFO-style AI spend advisor. Write in plain English. Be specific, not generic.

**User:**
```
You are a concise AI spend advisor helping startup founders. Write a 100-word personalized paragraph summarizing this AI spend audit.
Team size: {teamSize}
Primary use case: {useCase}
Total monthly savings identified: ${totalMonthlySavings}
Top recommendations: {highPriorityRecs — format: "toolId: action (saves $X/mo)"}
Savings level: {savingsLevel}
Be specific, direct, and end with one action to take first. Never use jargon or mention "audit" more than once.
```

**Model:** `claude-3-5-haiku-20241022`  
**Max tokens:** 200  
**Timeout:** 8 seconds  
**Fallback:** Deterministic template in `buildFallbackSummary()` in `/api/summary/route.ts`

---

## Fallback Template

```
Your {teamSize}-person team focused on {useCase} is spending on {N} AI tools.
We found ${totalMonthlySavings}/month (${totalAnnualSavings}/year) in potential savings.
[If high-priority rec exists]: The biggest opportunity is to {action} on {toolId}, saving ${savings}/month.
[If optimal]: Your stack is well-optimized — check back as new tools and plans launch.
[Otherwise]: Start with the highest-priority recommendations to capture quick wins immediately.
```
