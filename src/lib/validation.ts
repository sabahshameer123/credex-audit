import { z } from 'zod';

const toolIdEnum = z.enum([
  'cursor',
  'github_copilot',
  'claude',
  'chatgpt',
  'anthropic_api',
  'openai_api',
  'gemini',
  'windsurf',
]);

const useCaseEnum = z.enum(['coding', 'writing', 'data', 'research', 'mixed']);

const toolEntrySchema = z.object({
  toolId: toolIdEnum,
  planId: z.string().min(1).max(50),
  seats: z.number().int().min(1).max(100000),
  monthlySpend: z.number().min(0).max(10_000_000),
});

export const auditFormSchema = z.object({
  teamSize: z.number().int().min(1).max(100000),
  useCase: useCaseEnum,
  tools: z
    .array(toolEntrySchema)
    .min(1, 'Add at least one tool')
    .max(8, 'Maximum 8 tools'),
});
