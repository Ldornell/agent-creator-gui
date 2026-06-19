export interface Skill {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
}

export interface Integration {
  id: string;
  type: string;
  name: string;
  apiKey?: string;
  endpoint?: string;
  enabled: boolean;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  purpose: string;
  skills: Skill[];
  integrations: Integration[];
  tone: 'professional' | 'friendly' | 'technical' | 'casual';
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
  fallbackBehavior: string;
  logging: boolean;
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface AgentTemplate {
  id: string;
  name: string;
  description: string;
  agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt' | 'version'>;
}