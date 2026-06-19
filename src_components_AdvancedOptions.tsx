import React, { useState } from 'react';
import { Agent } from '../types/agent';
import { ChevronDown } from 'lucide-react';

interface AdvancedOptionsProps {
  agent: Agent;
  onChange: (agent: Agent) => void;
}

export const AdvancedOptions: React.FC<AdvancedOptionsProps> = ({
  agent,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-3 text-lg font-bold text-gray-900 hover:bg-gray-50 rounded px-3"
      >
        <span>Advanced Options</span>
        <ChevronDown
          size={24}
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="border-t mt-4 pt-6 space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900 font-medium">Version History</p>
            <p className="text-xs text-blue-800 mt-1">Current: v{agent.version}</p>
            <p className="text-xs text-blue-700 mt-2">
              Created: {new Date(agent.createdAt).toLocaleDateString()}
              <br />
              Updated: {new Date(agent.updatedAt).toLocaleDateString()}
            </p>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <p className="text-sm text-yellow-900 font-medium">Agent ID</p>
            <code className="text-xs text-yellow-800 break-all mt-2 block">
              {agent.id}
            </code>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Configuration (JSON)
            </label>
            <textarea
              defaultValue={JSON.stringify({ agent: agent.id }, null, 2)}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-xs focus:ring-2 focus:ring-blue-500"
              readOnly
            />
          </div>
        </div>
      )}
    </div>
  );
};