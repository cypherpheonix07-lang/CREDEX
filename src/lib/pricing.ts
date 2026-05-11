import { PlanType, ToolName } from '@/types/audit';

export interface PricingPlan {
  type: PlanType;
  pricePerUser: number;
  minSeats?: number;
}

export const PRICING_DATA: Record<ToolName, PricingPlan[]> = {
  'Cursor': [
    { type: 'Hobby', pricePerUser: 0 },
    { type: 'Pro', pricePerUser: 20 },
    { type: 'Business', pricePerUser: 40 },
    { type: 'Enterprise', pricePerUser: 0 }, // Custom
  ],
  'GitHub Copilot': [
    { type: 'Individual', pricePerUser: 10 },
    { type: 'Business', pricePerUser: 19 },
    { type: 'Enterprise', pricePerUser: 39 },
  ],
  'Claude': [
    { type: 'Free', pricePerUser: 0 },
    { type: 'Pro', pricePerUser: 20 },
    { type: 'Max', pricePerUser: 100 },
    { type: 'Team', pricePerUser: 30, minSeats: 5 },
    { type: 'Enterprise', pricePerUser: 0 }, // Custom
    { type: 'Usage-based', pricePerUser: 0 },
  ],
  'ChatGPT': [
    { type: 'Free', pricePerUser: 0 },
    { type: 'Plus', pricePerUser: 20 },
    { type: 'Team', pricePerUser: 30, minSeats: 2 },
    { type: 'Enterprise', pricePerUser: 0 }, // Custom
    { type: 'Usage-based', pricePerUser: 0 },
  ],
  'Gemini': [
    { type: 'Pro', pricePerUser: 20 },
    { type: 'Ultra', pricePerUser: 300 },
    { type: 'Usage-based', pricePerUser: 0 },
  ],
  'Windsurf': [
    { type: 'Free', pricePerUser: 0 },
    { type: 'Pro', pricePerUser: 15 },
    { type: 'Teams', pricePerUser: 35 },
  ],
  'Anthropic API': [
    { type: 'Usage-based', pricePerUser: 0 },
  ],
  'OpenAI API': [
    { type: 'Usage-based', pricePerUser: 0 },
  ],
};
