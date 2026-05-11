import type { ToolId } from '@/types/index';

export const PRICING: Record<ToolId, Record<string, number | null>> = {
  cursor: { hobby: 0, pro: 20, business: 40, enterprise: null },
  github_copilot: { individual: 10, business: 19, enterprise: 39 },
  claude: { free: 0, pro: 20, max: 100, team: 30, enterprise: null },
  chatgpt: { plus: 20, team: 30, enterprise: null },
  anthropic_api: { direct: 0 },
  openai_api: { direct: 0 },
  gemini: { standard: 0, advanced: 19.99, api: 0 },
  windsurf: { free: 0, pro: 15, teams: 35 },
};

export const TOOL_NAMES: Record<ToolId, string> = {
  cursor: 'Cursor',
  github_copilot: 'GitHub Copilot',
  claude: 'Claude',
  chatgpt: 'ChatGPT',
  anthropic_api: 'Anthropic API',
  openai_api: 'OpenAI API',
  gemini: 'Gemini',
  windsurf: 'Windsurf',
};

export const PLAN_OPTIONS: Record<ToolId, { value: string; label: string }[]> = {
  cursor: [
    { value: 'hobby', label: 'Hobby (free)' },
    { value: 'pro', label: 'Pro ($20/mo)' },
    { value: 'business', label: 'Business ($40/seat)' },
    { value: 'enterprise', label: 'Enterprise (custom)' },
  ],
  github_copilot: [
    { value: 'individual', label: 'Individual ($10/mo)' },
    { value: 'business', label: 'Business ($19/seat)' },
    { value: 'enterprise', label: 'Enterprise ($39/seat)' },
  ],
  claude: [
    { value: 'free', label: 'Free' },
    { value: 'pro', label: 'Pro ($20/mo)' },
    { value: 'max', label: 'Max ($100/mo)' },
    { value: 'team', label: 'Team ($30/seat, min 5)' },
    { value: 'enterprise', label: 'Enterprise (custom)' },
  ],
  chatgpt: [
    { value: 'plus', label: 'Plus ($20/mo)' },
    { value: 'team', label: 'Team ($30/seat, min 2)' },
    { value: 'enterprise', label: 'Enterprise (custom)' },
  ],
  anthropic_api: [{ value: 'direct', label: 'API direct (pay-per-token)' }],
  openai_api: [{ value: 'direct', label: 'API direct (pay-per-token)' }],
  gemini: [
    { value: 'standard', label: 'Standard (free)' },
    { value: 'advanced', label: 'Advanced ($19.99/mo)' },
    { value: 'api', label: 'API direct (pay-per-token)' },
  ],
  windsurf: [
    { value: 'free', label: 'Free' },
    { value: 'pro', label: 'Pro ($15/seat)' },
    { value: 'teams', label: 'Teams ($35/seat)' },
  ],
};
