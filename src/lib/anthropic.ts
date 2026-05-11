import Anthropic from '@anthropic-ai/sdk';
import { env } from './env';

const anthropic = new Anthropic({
  apiKey: env.ANTHROPIC_API_KEY,
});

export async function generateSummaryWithFallback(params: {
  teamSize: number;
  useCase: string;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  topRecommendations: string;
  resultsCount: number;
}) {
  const { teamSize, useCase, totalMonthlySavings, totalAnnualSavings, topRecommendations, resultsCount } = params;

  const prompt = `You are a concise AI spend advisor helping startup founders. Write a 100-word personalized paragraph summarizing this AI spend audit.
Team size: ${teamSize}
Primary use case: ${useCase}
Total monthly savings identified: $${totalMonthlySavings}
Top recommendations: ${topRecommendations}
Be specific, direct, and end with one action to take first. Never use jargon or mention "audit" more than once.`;

  try {
    const timeoutPromise = new Promise<null>((_, reject) =>
      setTimeout(() => reject(new Error('Anthropic timeout')), 8000)
    );

    const responsePromise = anthropic.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 200,
      messages: [{ role: 'user', content: prompt }],
    });

    const response = await Promise.race([responsePromise, timeoutPromise]);

    if (!response || response.content[0].type !== 'text') {
      throw new Error('Invalid Anthropic response');
    }

    return response.content[0].text;
  } catch (error) {
    console.error('Anthropic error, using fallback:', error);
    return buildFallbackSummary(teamSize, useCase, resultsCount, totalMonthlySavings, totalAnnualSavings, topRecommendations);
  }
}

function buildFallbackSummary(
  teamSize: number,
  useCase: string,
  resultsCount: number,
  totalMonthlySavings: number,
  totalAnnualSavings: number,
  topRec: string
) {
  const annual = totalAnnualSavings.toLocaleString();
  const monthly = totalMonthlySavings.toLocaleString();
  
  let summary = `Your ${teamSize}-person team focused on ${useCase} is spending on ${resultsCount} AI tools. We found $${monthly}/month ($${annual}/year) in potential savings.`;
  
  if (totalMonthlySavings > 0) {
    summary += ` The biggest opportunity is to address ${topRec.split(':')[0]} first. Start with your highest-priority recommendations to capture quick wins immediately.`;
  } else {
    summary += ` Your stack is well-optimized — check back as new tools and plans launch.`;
  }
  
  return summary;
}
