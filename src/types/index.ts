export type ToolId =
  | 'cursor' | 'github_copilot' | 'claude' | 'chatgpt'
  | 'anthropic_api' | 'openai_api' | 'gemini' | 'windsurf'

export type UseCase = 'coding' | 'writing' | 'data' | 'research' | 'mixed'

export type PlanId = string

export interface ToolInput {
  toolId: ToolId
  plan: PlanId
  monthlySpend: number
  seats: number
  enabled: boolean
}

export interface AuditInput {
  tools: ToolInput[]
  teamSize: number
  useCase: UseCase
}

export type Priority = 'high' | 'medium' | 'low' | 'optimal'
export type SavingsLevel = 'high' | 'moderate' | 'optimal'

export interface AuditRecommendation {
  toolId: ToolId
  currentCost: number
  recommendedAction: string
  savings: number
  reasoning: string
  credexRelevant: boolean
  priority: Priority
}

export interface AuditReport {
  id: string
  totalMonthlySavings: number
  totalAnnualSavings: number
  results: AuditRecommendation[]
  teamSize: number
  useCase: UseCase
  savingsLevel: SavingsLevel
  createdAt: string
}

export interface LeadInput {
  auditId: string
  email: string
  companyName?: string
  role?: string
  teamSize?: number
  honeypot: string
}
