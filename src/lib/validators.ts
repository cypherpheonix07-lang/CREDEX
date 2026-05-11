import { z } from 'zod';

// Base types for tools and use cases
export const ToolIdSchema = z.enum([
  'cursor',
  'github_copilot',
  'claude',
  'chatgpt',
  'anthropic_api',
  'openai_api',
  'gemini',
  'windsurf',
]);

export const UseCaseSchema = z.enum([
  'coding',
  'writing',
  'data',
  'research',
  'mixed',
]);

// Input for creating an audit
export const ToolInputSchema = z.object({
  toolId: ToolIdSchema,
  plan: z.string().min(1),
  monthlySpend: z.number().min(0).max(100000),
  seats: z.number().int().min(1).max(1000),
  enabled: z.boolean().default(true),
});

export const AuditInputSchema = z.object({
  tools: z.array(ToolInputSchema).min(1).max(20),
  teamSize: z.number().int().min(1).max(1000),
  useCase: UseCaseSchema,
});

// Input for lead capture
export const LeadSchema = z.object({
  auditId: z.string().uuid(),
  email: z.string().email(),
  companyName: z.string().max(100).optional(),
  role: z.string().max(100).optional(),
  honeypot: z.string().max(0, 'Bot detected').optional(),
});

// UUID validator for route params
export const UuidSchema = z.string().uuid();
