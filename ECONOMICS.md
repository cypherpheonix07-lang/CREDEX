# Economics

## Cost to Run SpendSight

### Fixed Costs (per month)
| Service | Cost |
|---------|------|
| Vercel Hobby | $0 |
| Supabase Free Tier | $0 |
| Resend Free Tier (100 emails/day) | $0 |
| Domain | ~$1/mo amortized |
| **Total at launch** | **~$1/mo** |

### Variable Costs (Anthropic API)
- Model: claude-3-5-haiku-20241022
- Input: ~400 tokens/summary × $0.80/MTok = **$0.00032/summary**
- Output: ~200 tokens × $4.00/MTok = **$0.0008/summary**
- Total per audit: ~**$0.00112**
- At 1,000 audits/month: **~$1.12/month**
- At 10,000 audits/month: **~$11.20/month**

### Break-Even
SpendSight is a **loss leader** for Credex. A single Credex credit deal sourced from a high-value lead (typically $5k–$50k ACV) covers years of infrastructure costs.

## Revenue Model (Credex)
- SpendSight generates qualified leads (teams spending >$500/mo on AI)
- Credex converts them to credit package customers
- Estimated: 5% of high-value leads → Credex customer @ avg $10k ACV
- 20 high-value leads/month × 5% = 1 customer/month = $10k MRR growth
