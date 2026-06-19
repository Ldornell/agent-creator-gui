import { Agent, AgentTemplate } from '../types/agent';

const AGENTS_STORAGE_KEY = 'agent_creator_agents';
const TEMPLATES_STORAGE_KEY = 'agent_creator_templates';

export const saveAgentsToStorage = (agents: Agent[]): void => {
  try {
    localStorage.setItem(AGENTS_STORAGE_KEY, JSON.stringify(agents));
  } catch (error) {
    console.error('Failed to save agents to storage:', error);
  }
};

export const loadAgentsFromStorage = (): Agent[] => {
  try {
    const stored = localStorage.getItem(AGENTS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load agents from storage:', error);
    return [];
  }
};

export const saveTemplatesToStorage = (templates: AgentTemplate[]): void => {
  try {
    localStorage.setItem(TEMPLATES_STORAGE_KEY, JSON.stringify(templates));
  } catch (error) {
    console.error('Failed to save templates to storage:', error);
  }
};

export const loadTemplatesFromStorage = (): AgentTemplate[] => {
  try {
    const stored = localStorage.getItem(TEMPLATES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load templates from storage:', error);
    return [];
  }
};

export const exportAgentAsJSON = (agent: Agent): string => {
  return JSON.stringify(agent, null, 2);
};

export const importAgentFromJSON = (json: string): Agent | null => {
  try {
    return JSON.parse(json);
  } catch (error) {
    console.error('Failed to parse JSON:', error);
    return null;
  }
};