# Metrics

## North Star Metric
**Audits completed per week** — indicates product-market fit and reach.

## Acquisition Metrics
| Metric | Target (Week 1) | Target (Month 1) |
|--------|----------------|-----------------|
| Unique visitors | 500 | 5,000 |
| Audits started | 150 | 1,500 |
| Audits completed | 80 | 800 |
| Lead form submissions | 25 | 250 |

## Engagement Metrics
| Metric | Definition |
|--------|-----------|
| Completion rate | Audits completed / Audits started |
| Lead capture rate | Emails submitted / Results viewed |
| Share rate | /audit/[id] visits from external source / total audits |

## Revenue Proxy Metrics (for Credex)
| Metric | Definition |
|--------|-----------|
| High-value leads | Audits with savings_level = 'high' that submit email |
| Credex CTA clicks | Clicks on "Book Free Consultation" button |
| Avg. savings found | Mean totalMonthlySavings across all audits |

## Tracking Implementation
- Supabase `audits` table gives raw completion counts
- `leads.high_value` boolean flags high-value pipeline leads
- Add Plausible or PostHog for event tracking (no PII)
