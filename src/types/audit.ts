export type ToolName = 
  | 'Cursor'
  | 'GitHub Copilot'
  | 'Claude'
  | 'ChatGPT'
  | 'Anthropic API'
  | 'OpenAI API'
  | 'Gemini'
  | 'Windsurf';

export type PlanType = 
  | 'Free'
  | 'Hobby'
  | 'Pro'
  | 'Plus'
  | 'Max'
  | 'Team'
  | 'Business'
  | 'Enterprise'
  | 'Ultra'
  | 'Usage-based'
  | 'Individual'
  | 'Teams';

export type UseCase = 'coding' | 'writing' | 'data analysis' | 'research' | 'mixed';

export interface ToolInput {
  name: ToolName;
  plan: PlanType;
  seats: number;
  monthlySpend: number;
}

export interface AuditFormData {
  tools: ToolInput[];
  teamSize: number;
  useCase: UseCase;
}

export interface Recommendation {
  toolName: ToolName;
  currentPlan: PlanType;
  currentCost: number;
  recommendedAction: string;
  projectedCost: number;
  savingsPerMonth: number;
  savingsPerYear: number;
  reason: string;
  severity: 'low' | 'medium' | 'high';
}

export interface AuditResult {
  recommendations: Recommendation[];
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  totalMonthlySpend: number;
  biggestOverspendTool: string;
  biggestSaving: number;
  topRecommendation: string;
  shouldShowCredexCTA: boolean;
}

export interface Lead {
  email: string;
  companyName?: string;
  role?: string;
  teamSize: number;
  totalMonthlySpend: number;
  totalSavings: number;
  auditId: string;
  isHighSavings: boolean;
}
