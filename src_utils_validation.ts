export const generateId = (): string => {
  return `agent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const validateAgentName = (name: string): string | null => {
  if (!name || name.trim().length === 0) {
    return 'Agent name is required';
  }
  if (name.length > 100) {
    return 'Agent name must be less than 100 characters';
  }
  return null;
};

export const validateTemperature = (temp: number): string | null => {
  if (temp < 0 || temp > 1) {
    return 'Temperature must be between 0 and 1';
  }
  return null;
};

export const validateMaxTokens = (tokens: number): string | null => {
  if (tokens < 100 || tokens > 8000) {
    return 'Max tokens must be between 100 and 8000';
  }
  return null;
};

export const validateSystemPrompt = (prompt: string): string | null => {
  if (prompt.length > 5000) {
    return 'System prompt must be less than 5000 characters';
  }
  return null;
};