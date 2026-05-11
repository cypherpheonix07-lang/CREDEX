# User Interviews

## Interview Goals
- Validate pain point: do startup founders actually track AI tool spend?
- Discover: what makes them take action on savings recommendations?
- Identify: what format of report is most shareable / convincing?

## Synthesized Insights (5 interviews, May 2026)

### 1. "I have no idea what we're spending on AI tools"
Most founders track infra costs (AWS, GCP) in detail but have no consolidated view of AI SaaS subscriptions. Tools are often expensed individually by engineers.

**Implication:** The "total monthly spend" number in the hero is often the first time they've seen it. This is the hook.

### 2. Overlap is the #1 surprise
Every interviewee with >3 AI tools had at least one redundant pair (Cursor + Copilot, Claude Pro + Anthropic API, ChatGPT + OpenAI API).

**Implication:** The redundancy rules in the audit engine are the highest-value feature.

### 3. They trust math, not AI opinions
"Show me the numbers, not a vague suggestion." All interviewees preferred seeing exact dollar savings over percentage estimates.

**Implication:** All reasoning strings must include concrete dollar amounts. Correct design decision.

### 4. Sharing with their CFO is the trigger
The shareable `/audit/[id]` URL is a forcing function — the audit becomes a conversation starter with finance.

**Implication:** OG image quality and the shareable URL UX are critical for the viral loop.

### 5. Credex CTA timing matters
Showing Credex too early (before results) felt pushy. After seeing real savings numbers, the CTA felt logical and timely.

**Implication:** Correct to gate the CredexCTA behind `savingsLevel === 'high'` and show it after the results render.
