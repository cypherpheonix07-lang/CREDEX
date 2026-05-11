import { AuditInput, AuditRecommendation, ToolId, UseCase, Priority } from '@/types/index';
import { PRICING, TOOL_NAMES } from './pricingData';

export function auditEngine(input: AuditInput): AuditRecommendation[] {
  const { tools, teamSize, useCase } = input;
  const enabledTools = tools.filter((t) => t.enabled);
  const recommendations: AuditRecommendation[] = [];

  // Helper to find tool in input
  const getTool = (id: ToolId) => enabledTools.find((t) => t.toolId === id);

  for (const tool of enabledTools) {
    let rec: AuditRecommendation = {
      toolId: tool.toolId,
      currentCost: tool.monthlySpend,
      recommendedAction: 'No change needed',
      savings: 0,
      reasoning: 'Your current plan is well-matched to your team size and use case.',
      credexRelevant: false,
      priority: 'optimal',
    };

    const seats = tool.seats;

    // RULE 1 — PLAN-SEAT FIT
    if (tool.toolId === 'claude' && tool.plan === 'team' && teamSize < 5) {
      const currentCost = 30 * seats;
      const targetCost = 20 * teamSize; // Assuming Pro for each user
      rec.savings = currentCost - targetCost;
      rec.recommendedAction = `Downgrade to Pro for ${teamSize} users`;
      rec.reasoning = `Claude Team at $30×${seats} seats = $${currentCost}/mo vs Pro at $20×${teamSize} users = $${targetCost}/mo`;
      rec.priority = 'high';
    } else if (tool.toolId === 'chatgpt' && tool.plan === 'team' && seats === 1) {
      rec.savings = 30 - 20;
      rec.recommendedAction = 'Switch to Plus plan';
      rec.reasoning = 'ChatGPT Team requires minimum 2 seats. For 1 user, Plus plan saves $10/mo.';
      rec.priority = 'medium';
    } else if (tool.toolId === 'github_copilot' && tool.plan === 'enterprise' && seats <= 3) {
      rec.savings = (39 - 19) * seats;
      rec.recommendedAction = 'Switch to Business plan';
      rec.reasoning = `Enterprise features are rarely utilized for < 4 seats. Business plan saves $20/seat/mo ($${rec.savings}/mo total).`;
      rec.priority = 'medium';
    } else if (tool.toolId === 'cursor' && tool.plan === 'business' && seats === 1) {
      rec.savings = 20;
      rec.recommendedAction = 'Switch to Pro plan';
      rec.reasoning = 'Cursor Business at $40 vs Pro at $20 saves $20/mo for a single seat.';
      rec.priority = 'medium';
    }

    // RULE 2 — SAME-VENDOR DOWNGRADE (Only if Rule 1 didn't find savings yet)
    if (rec.savings === 0) {
      if (tool.toolId === 'claude' && tool.plan === 'max' && useCase !== 'coding') {
        rec.savings = 80;
        rec.recommendedAction = 'Downgrade to Pro plan';
        rec.reasoning = 'Claude Max is optimized for heavy coding/long context. Pro at $20/mo meets writing/data needs.';
        rec.priority = 'medium';
      } else if (tool.toolId === 'github_copilot' && tool.plan === 'enterprise' && (useCase === 'writing' || useCase === 'data')) {
        rec.savings = (39 - 10) * seats;
        rec.recommendedAction = 'Downgrade to Individual plan';
        rec.reasoning = 'Copilot Enterprise for non-coding roles is overkill. Individual plan saves $29/seat/mo.';
        rec.priority = 'high';
      } else if (tool.toolId === 'windsurf' && tool.plan === 'teams' && seats <= 2) {
        rec.savings = (35 - 15) * seats;
        rec.recommendedAction = 'Switch to Pro plan';
        rec.reasoning = `Windsurf Teams for small groups is $20/seat/mo more expensive than Pro ($${rec.savings}/mo total).`;
        rec.priority = 'medium';
      }
    }

    // RULE 3 — CROSS-TOOL REDUNDANCY
    if (tool.toolId === 'github_copilot' && getTool('cursor')) {
      if (useCase === 'coding') {
        rec.savings = tool.monthlySpend;
        rec.recommendedAction = 'Drop GitHub Copilot';
        rec.reasoning = 'Cursor includes a full Copilot-style engine. Keeping both is redundant for coding teams.';
        rec.priority = 'high';
      } else if (useCase === 'writing' || useCase === 'data') {
        rec.savings = tool.monthlySpend;
        rec.recommendedAction = 'Drop GitHub Copilot';
        rec.reasoning = 'GitHub Copilot adds little value for writing/data roles compared to general AI tools.';
        rec.priority = 'medium';
      }
    }

    if (tool.toolId === 'claude' && tool.plan !== 'free' && getTool('anthropic_api')) {
      rec.recommendedAction = rec.recommendedAction === 'No change needed' ? 'Evaluate API redundancy' : rec.recommendedAction;
      rec.reasoning += " You're paying for Claude plans and API separately — pick one based on usage volume.";
      if (rec.priority === 'optimal') rec.priority = 'low';
    }

    if (tool.toolId === 'chatgpt' && tool.plan !== 'plus' && getTool('openai_api')) {
      rec.recommendedAction = rec.recommendedAction === 'No change needed' ? 'Evaluate API redundancy' : rec.recommendedAction;
      rec.reasoning += " You're paying for ChatGPT and OpenAI API separately — pick one based on usage volume.";
      if (rec.priority === 'optimal') rec.priority = 'low';
    }

    // RULE 4 — API DIRECT VS FLAT PLAN
    if (tool.toolId === 'anthropic_api' || tool.toolId === 'openai_api') {
      if (tool.monthlySpend < 20) {
        rec.recommendedAction = 'Consider flat plan';
        rec.reasoning = `At $${tool.monthlySpend}/mo usage, a flat plan ($20/mo) like Claude Pro or ChatGPT Plus may give better value with higher limits.`;
        rec.priority = 'low';
      } else if (tool.monthlySpend > 500) {
        rec.reasoning += ' Your API spend is high — Credex credits can provide 15-30% discount.';
        rec.credexRelevant = true;
        rec.priority = 'medium';
      } else if (tool.monthlySpend > 100) {
        rec.credexRelevant = true;
      }
    }

    // RULE 5 — CREDEX RELEVANCE FLAG
    if (
      tool.monthlySpend / tool.seats > 30 ||
      tool.plan === 'enterprise' ||
      (tool.toolId.includes('api') && tool.monthlySpend > 100)
    ) {
      rec.credexRelevant = true;
    }

    recommendations.push(rec);
  }

  // Cross-tool Credex check
  const totalSpend = enabledTools.reduce((s, t) => s + t.monthlySpend, 0);
  if (totalSpend > 200) {
    recommendations.forEach(r => r.credexRelevant = true);
  }

  return recommendations;
}
