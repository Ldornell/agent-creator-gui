import React from 'react';
import { Agent } from '../types/agent';
import { Plus, Edit3, Trash2 } from 'lucide-react';

interface SidebarProps {
  agents: Agent[];
  currentAgent: Agent | null;
  onCreateNew: () => void;
  onSelectAgent: (agent: Agent) => void;
  onDeleteAgent: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  agents,
  currentAgent,
  onCreateNew,
  onSelectAgent,
  onDeleteAgent,
}) => {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col h-screen shadow-lg">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">Agent Creator</h1>
        <p className="text-gray-400 text-sm mt-1">Build & Manage Agents</p>
      </div>

      <button
        onClick={onCreateNew}
        className="m-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition"
      >
        <Plus size={18} /> New Agent
      </button>

      <div className="flex-1 overflow-y-auto px-4 space-y-2">
        {agents.length === 0 ? (
          <p className="text-gray-400 text-sm py-4">No agents yet. Create one!</p>
        ) : (
          agents.map((agent) => (
            <div
              key={agent.id}
              className={`p-3 rounded-lg cursor-pointer group transition ${
                currentAgent?.id === agent.id
                  ? 'bg-blue-600'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
              onClick={() => onSelectAgent(agent)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{agent.name}</p>
                  <p className="text-xs text-gray-300 truncate">
                    {agent.description || 'No description'}
                  </p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteAgent(agent.id);
                }}
                className="mt-2 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 text-xs flex items-center gap-1 transition"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-gray-800 p-4 text-xs text-gray-400">
        <p>Total Agents: {agents.length}</p>
      </div>
    </div>
  );
};