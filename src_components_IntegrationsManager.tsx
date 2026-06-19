import React, { useState } from 'react';
import { Agent, Integration } from '../types/agent';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { generateId } from '../utils/validation';

interface IntegrationsManagerProps {
  agent: Agent;
  onChange: (agent: Agent) => void;
}

const INTEGRATION_TYPES = [
  'Slack',
  'Discord',
  'Email',
  'HTTP Webhook',
  'Database',
  'REST API',
  'GraphQL',
  'Custom',
];

export const IntegrationsManager: React.FC<IntegrationsManagerProps> = ({
  agent,
  onChange,
}) => {
  const [newIntegrationType, setNewIntegrationType] = useState('');
  const [newIntegrationName, setNewIntegrationName] = useState('');
  const [showApiKeys, setShowApiKeys] = useState<Record<string, boolean>>({});

  const addIntegration = () => {
    if (!newIntegrationType || !newIntegrationName) return;

    const integration: Integration = {
      id: generateId(),
      type: newIntegrationType,
      name: newIntegrationName,
      enabled: true,
    };
    onChange({ ...agent, integrations: [...agent.integrations, integration] });
    setNewIntegrationType('');
    setNewIntegrationName('');
  };

  const removeIntegration = (integrationId: string) => {
    onChange({
      ...agent,
      integrations: agent.integrations.filter(i => i.id !== integrationId),
    });
  };

  const toggleIntegration = (integrationId: string) => {
    onChange({
      ...agent,
      integrations: agent.integrations.map(i =>
        i.id === integrationId ? { ...i, enabled: !i.enabled } : i
      ),
    });
  };

  const updateIntegration = (
    integrationId: string,
    field: keyof Integration,
    value: any
  ) => {
    onChange({
      ...agent,
      integrations: agent.integrations.map(i =>
        i.id === integrationId ? { ...i, [field]: value } : i
      ),
    });
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900">Integrations</h2>

      <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm font-medium text-gray-700">Add New Integration</p>
        <select
          value={newIntegrationType}
          onChange={(e) => setNewIntegrationType(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select integration type</option>
          {INTEGRATION_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={newIntegrationName}
          onChange={(e) => setNewIntegrationName(e.target.value)}
          placeholder="Integration name (e.g., Support Slack Channel)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addIntegration}
          disabled={!newIntegrationType || !newIntegrationName}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium flex items-center justify-center gap-2"
        >
          <Plus size={18} /> Add Integration
        </button>
      </div>

      <div className="border-t pt-6">
        <h3 className="font-semibold text-gray-900 mb-3">
          Current Integrations ({agent.integrations.length})
        </h3>
        {agent.integrations.length === 0 ? (
          <p className="text-gray-500 text-sm">No integrations added yet</p>
        ) : (
          <div className="space-y-3">
            {agent.integrations.map((integration) => (
              <div
                key={integration.id}
                className="p-4 border border-gray-200 rounded-lg space-y-3 bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <input
                      type="checkbox"
                      checked={integration.enabled}
                      onChange={() => toggleIntegration(integration.id)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div>
                      <p className="font-medium text-gray-900">
                        {integration.name}
                      </p>
                      <p className="text-xs text-gray-600">{integration.type}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeIntegration(integration.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Endpoint URL"
                  value={integration.endpoint || ''}
                  onChange={(e) =>
                    updateIntegration(integration.id, 'endpoint', e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500"
                />

                <div className="flex gap-2">
                  <input
                    type={
                      showApiKeys[integration.id] ? 'text' : 'password'
                    }
                    placeholder="API Key (optional)"
                    value={integration.apiKey || ''}
                    onChange={(e) =>
                      updateIntegration(integration.id, 'apiKey', e.target.value)
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() =>
                      setShowApiKeys({
                        ...showApiKeys,
                        [integration.id]: !showApiKeys[integration.id],
                      })
                    }
                    className="px-3 py-2 border border-gray-300 rounded text-gray-600 hover:bg-gray-100"
                  >
                    {showApiKeys[integration.id] ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};