import type { Tool } from '@/types';

// All prices are USD/seat/month as of submission week (May 2026)
// Sources documented in PRICING_DATA.md

export const TOOLS: Tool[] = [
  {
    id: 'cursor',
    name: 'Cursor',
    vendor: 'Anysphere',
    category: 'coding_assistant',
    plans: [
      {
        id: 'hobby',
        name: 'Hobby',
        pricePerSeat: 0,
        features: ['2000 completions/month', 'Limited fast requests'],
        bestFor: ['coding'],
      },
      {
        id: 'pro',
        name: 'Pro',
        pricePerSeat: 20,
        features: ['Unlimited completions', '500 fast requests/month', 'Claude 3.5, GPT-4o'],
        bestFor: ['coding'],
      },
      {
        id: 'business',
        name: 'Business',
        pricePerSeat: 40,
        minSeats: 1,
        features: ['Everything in Pro', 'Centralized billing', 'Usage analytics', 'SSO'],
        bestFor: ['coding'],
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        pricePerSeat: 60,
        minSeats: 20,
        features: ['Everything in Business', 'Custom contract', 'Dedicated support'],
        bestFor: ['coding'],
      },
    ],
  },
  {
    id: 'github_copilot',
    name: 'GitHub Copilot',
    vendor: 'GitHub (Microsoft)',
    category: 'coding_assistant',
    plans: [
      {
        id: 'individual',
        name: 'Individual',
        pricePerSeat: 10,
        maxSeats: 1,
        features: ['Code completions', 'Chat in IDE', 'CLI support'],
        bestFor: ['coding'],
      },
      {
        id: 'business',
        name: 'Business',
        pricePerSeat: 19,
        minSeats: 1,
        features: ['Everything in Individual', 'Organization policies', 'Audit logs', 'IP indemnity'],
        bestFor: ['coding'],
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        pricePerSeat: 39,
        minSeats: 1,
        features: ['Everything in Business', 'Copilot Chat in GitHub.com', 'PR summaries', 'Fine-tuned models'],
        bestFor: ['coding'],
      },
    ],
  },
  {
    id: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    category: 'chat_ai',
    plans: [
      {
        id: 'free',
        name: 'Free',
        pricePerSeat: 0,
        features: ['Claude 3.5 Haiku', 'Limited messages/day'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'pro',
        name: 'Pro',
        pricePerSeat: 20,
        maxSeats: 1,
        features: ['Claude 3.5 Sonnet & Opus', '5x more usage than Free', 'Projects', 'Priority access'],
        bestFor: ['writing', 'research', 'data', 'mixed'],
      },
      {
        id: 'max',
        name: 'Max',
        pricePerSeat: 100,
        maxSeats: 1,
        features: ['Everything in Pro', '5x more usage than Pro', 'Extended thinking'],
        bestFor: ['research', 'data', 'mixed'],
      },
      {
        id: 'team',
        name: 'Team',
        pricePerSeat: 30,
        minSeats: 2,
        features: ['Claude 3.5 Sonnet & Opus', 'Shared Projects', 'Central billing', 'Priority access'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        pricePerSeat: 60,
        minSeats: 5,
        features: ['Everything in Team', 'SSO/SAML', 'Advanced admin', 'Custom context windows'],
        bestFor: ['writing', 'research', 'data', 'mixed'],
      },
    ],
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    category: 'chat_ai',
    plans: [
      {
        id: 'free',
        name: 'Free',
        pricePerSeat: 0,
        features: ['GPT-4o mini', 'Limited GPT-4o', 'Basic tools'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'plus',
        name: 'Plus',
        pricePerSeat: 20,
        maxSeats: 1,
        features: ['GPT-4o', 'Advanced data analysis', 'DALL·E', 'Browsing', 'GPTs'],
        bestFor: ['writing', 'research', 'data', 'mixed'],
      },
      {
        id: 'team',
        name: 'Team',
        pricePerSeat: 30,
        minSeats: 2,
        features: ['Everything in Plus', 'Shared workspace', 'Admin console', 'Data not used for training'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        pricePerSeat: 60,
        minSeats: 10,
        features: ['Everything in Team', 'SSO', 'Domain verification', 'Advanced security'],
        bestFor: ['writing', 'research', 'data', 'mixed'],
      },
    ],
  },
  {
    id: 'anthropic_api',
    name: 'Anthropic API',
    vendor: 'Anthropic',
    category: 'api_direct',
    plans: [
      {
        id: 'payg',
        name: 'Pay-as-you-go',
        pricePerSeat: 0, // usage-based, captured in monthlySpend
        features: ['Claude 3.5 Haiku: $0.80/MTok input', 'Claude 3.5 Sonnet: $3/MTok input', 'Claude 3 Opus: $15/MTok input'],
        bestFor: ['coding', 'writing', 'data', 'research', 'mixed'],
      },
    ],
  },
  {
    id: 'openai_api',
    name: 'OpenAI API',
    vendor: 'OpenAI',
    category: 'api_direct',
    plans: [
      {
        id: 'payg',
        name: 'Pay-as-you-go',
        pricePerSeat: 0,
        features: ['GPT-4o: $2.50/MTok input', 'GPT-4o mini: $0.15/MTok input', 'o1: $15/MTok input'],
        bestFor: ['coding', 'writing', 'data', 'research', 'mixed'],
      },
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    vendor: 'Google',
    category: 'chat_ai',
    plans: [
      {
        id: 'free',
        name: 'Free',
        pricePerSeat: 0,
        features: ['Gemini 1.5 Flash', 'Limited Advanced access', 'Google Workspace integration'],
        bestFor: ['writing', 'research', 'mixed'],
      },
      {
        id: 'advanced',
        name: 'Advanced (Google One AI Premium)',
        pricePerSeat: 19.99,
        maxSeats: 1,
        features: ['Gemini 1.5 Ultra', '2TB storage', 'Gemini in Gmail/Docs/Sheets'],
        bestFor: ['writing', 'research', 'data', 'mixed'],
      },
      {
        id: 'workspace',
        name: 'Workspace + Gemini Business',
        pricePerSeat: 24,
        minSeats: 1,
        features: ['Gemini in Workspace apps', 'Enterprise data protection', 'Gemini 1.5 Pro'],
        bestFor: ['writing', 'data', 'mixed'],
      },
      {
        id: 'api',
        name: 'API (pay-as-you-go)',
        pricePerSeat: 0,
        features: ['Gemini 1.5 Flash: $0.075/MTok input', 'Gemini 1.5 Pro: $3.50/MTok input'],
        bestFor: ['coding', 'data', 'mixed'],
      },
    ],
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    vendor: 'Codeium',
    category: 'coding_assistant',
    plans: [
      {
        id: 'free',
        name: 'Free',
        pricePerSeat: 0,
        features: ['Unlimited completions', 'Limited Flow credits'],
        bestFor: ['coding'],
      },
      {
        id: 'pro',
        name: 'Pro',
        pricePerSeat: 15,
        maxSeats: 1,
        features: ['500 Flow credits/month', 'Priority models', 'Claude 3.5, GPT-4o'],
        bestFor: ['coding'],
      },
      {
        id: 'teams',
        name: 'Teams',
        pricePerSeat: 35,
        minSeats: 3,
        features: ['Everything in Pro', 'Admin dashboard', 'SSO', 'Priority support'],
        bestFor: ['coding'],
      },
    ],
  },
];

export const TOOL_MAP = Object.fromEntries(TOOLS.map((t) => [t.id, t])) as Record<string, Tool>;

export function getToolPlan(toolId: string, planId: string) {
  const tool = TOOL_MAP[toolId];
  if (!tool) return null;
  return tool.plans.find((p) => p.id === planId) ?? null;
}
