import React from 'react';
import { Agent } from '../types/agent';
import { validateAgentName } from '../utils/validation';

interface BasicInfoProps {
  agent: Agent;
  onChange: (agent: Agent) => void;
  errors: Record<string, string>;
}

export const BasicInfo: React.FC<BasicInfoProps> = ({ agent, onChange, errors }) => {
  const handleChange = (field: keyof Agent, value: any) => {
    onChange({ ...agent, [field]: value });
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900">Basic Information</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Agent Name *
        </label>
        <input
          type="text"
          value={agent.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          } focus:ring-2 focus:ring-blue-500`}
          placeholder="e.g., Customer Support Bot"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          value={agent.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Describe what this agent does..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Primary Purpose *
        </label>
        <input
          type="text"
          value={agent.purpose}
          onChange={(e) => handleChange('purpose', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., Assist with customer inquiries"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          System Prompt
        </label>
        <textarea
          value={agent.systemPrompt}
          onChange={(e) => handleChange('systemPrompt', e.target.value)}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          placeholder="Define the agent's behavior and role..."
        />
        <p className="text-gray-500 text-xs mt-1">
          {agent.systemPrompt.length} / 5000 characters
        </p>
      </div>
    </div>
  );
};