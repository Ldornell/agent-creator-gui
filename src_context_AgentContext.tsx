import React, { createContext, useContext, useState, useCallback } from 'react';
import { Agent, AgentTemplate } from '../types/agent';
import { generateId } from '../utils/validation';

interface AgentContextType {
  agents: Agent[];
  currentAgent: Agent | null;
  templates: AgentTemplate[];
  setCurrentAgent: (agent: Agent | null) => void;
  saveAgent: (agent: Agent) => void;
  deleteAgent: (id: string) => void;
  createAgent: () => void;
  loadAgent: (id: string) => void;
  saveAsTemplate: (agent: Agent, templateName: string) => void;
}

const AgentContext = createContext<AgentContextType | undefined>(undefined);

export const AgentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [currentAgent, setCurrentAgent] = useState<Agent | null>(null);
  const [templates, setTemplates] = useState<AgentTemplate[]>([]);

  const createAgent = useCallback(() => {
    const newAgent: Agent = {
      id: generateId(),
      name: 'New Agent',
      description: '',
      purpose: '',
      skills: [],
      integrations: [],
      tone: 'professional',
      temperature: 0.7,
      maxTokens: 2048,
      systemPrompt: '',
      fallbackBehavior: 'apologize',
      logging: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
    };
    setCurrentAgent(newAgent);
  }, []);

  const saveAgent = useCallback((agent: Agent) => {
    const existingIndex = agents.findIndex(a => a.id === agent.id);
    const updatedAgent = {
      ...agent,
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      const newAgents = [...agents];
      newAgents[existingIndex] = updatedAgent;
      setAgents(newAgents);
    } else {
      setAgents([...agents, updatedAgent]);
    }
    setCurrentAgent(updatedAgent);
  }, [agents]);

  const deleteAgent = useCallback((id: string) => {
    setAgents(agents.filter(a => a.id !== id));
    if (currentAgent?.id === id) {
      setCurrentAgent(null);
    }
  }, [agents, currentAgent]);

  const loadAgent = useCallback((id: string) => {
    const agent = agents.find(a => a.id === id);
    if (agent) {
      setCurrentAgent(agent);
    }
  }, [agents]);

  const saveAsTemplate = useCallback((agent: Agent, templateName: string) => {
    const template: AgentTemplate = {
      id: generateId(),
      name: templateName,
      description: agent.description,
      agent: {
        name: agent.name,
        description: agent.description,
        purpose: agent.purpose,
        skills: agent.skills,
        integrations: agent.integrations,
        tone: agent.tone,
        temperature: agent.temperature,
        maxTokens: agent.maxTokens,
        systemPrompt: agent.systemPrompt,
        fallbackBehavior: agent.fallbackBehavior,
        logging: agent.logging,
      },
    };
    setTemplates([...templates, template]);
  }, [templates]);

  const value: AgentContextType = {
    agents,
    currentAgent,
    templates,
    setCurrentAgent,
    saveAgent,
    deleteAgent,
    createAgent,
    loadAgent,
    saveAsTemplate,
  };

  return (
    <AgentContext.Provider value={value}>
      {children}
    </AgentContext.Provider>
  );
};

export const useAgent = () => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error('useAgent must be used within AgentProvider');
  }
  return context;
};