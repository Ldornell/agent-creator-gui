import React from 'react';
import { Agent } from '../types/agent';
import { validateTemperature, validateMaxTokens } from '../utils/validation';

interface ToneSettingsProps {
  agent: Agent;
  onChange: (agent: Agent) => void;
  errors: Record<string, string>;
}

const TONE_OPTIONS = [
  { value: 'professional', label: 'Professional', description: 'Formal and business-like' },
  { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
  { value: 'technical', label: 'Technical', description: 'Detailed and precise' },
  { value: 'casual', label: 'Casual', description: 'Relaxed and conversational' },
];

const FALLBACK_BEHAVIORS = [
  'apologize',
  'ask_clarification',
  'escalate',
  'provide_default_response',
];

export const ToneSettings: React.FC<ToneSettingsProps> = ({
  agent,
  onChange,
  errors,
}) => {
  const handleChange = (field: keyof Agent, value: any) => {
    onChange({ ...agent, [field]: value });
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900">Tone & Response Settings</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Agent Tone
        </label>
        <div className="grid grid-cols-2 gap-3">
          {TONE_OPTIONS.map((tone) => (
            <button
              key={tone.value}
              onClick={() => handleChange('tone', tone.value)}
              className={`p-3 rounded-lg border-2 text-left transition ${
                agent.tone === tone.value
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <p className="font-semibold text-gray-900">{tone.label}</p>
              <p className="text-xs text-gray-600">{tone.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Temperature (Creativity): {agent.temperature.toFixed(2)}
        </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={agent.temperature}
          onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
          className="w-full"
        />
        <p className="text-xs text-gray-600 mt-1">
          Lower values (0) = more deterministic. Higher values (1) = more creative.
        </p>
        {errors.temperature && (
          <p className="text-red-500 text-sm mt-1">{errors.temperature}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Max Tokens: {agent.maxTokens}
        </label>
        <input
          type="range"
          min="100"
          max="8000"
          step="100"
          value={agent.maxTokens}
          onChange={(e) => handleChange('maxTokens', parseInt(e.target.value))}
          className="w-full"
        />
        <p className="text-xs text-gray-600 mt-1">
          Controls maximum length of responses. 1 token ≈ 4 characters.
        </p>
        {errors.maxTokens && (
          <p className="text-red-500 text-sm mt-1">{errors.maxTokens}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Fallback Behavior
        </label>
        <select
          value={agent.fallbackBehavior}
          onChange={(e) => handleChange('fallbackBehavior', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          {FALLBACK_BEHAVIORS.map((behavior) => (
            <option key={behavior} value={behavior}>
              {behavior.replace(/_/g, ' ').toUpperCase()}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-600 mt-1">
          What the agent should do when it can't answer a question.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={agent.logging}
          onChange={(e) => handleChange('logging', e.target.checked)}
          className="w-4 h-4 text-blue-600"
        />
        <label className="text-sm font-medium text-gray-700">
          Enable Logging
        </label>
        <p className="text-xs text-gray-600">
          Log all agent interactions for monitoring and debugging
        </p>
      </div>
    </div>
  );
};