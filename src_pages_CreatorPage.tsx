import React from 'react';
import { useAgent } from '../context/AgentContext';
import { AgentForm } from '../components/AgentForm';

export const CreatorPage: React.FC = () => {
  const { currentAgent, saveAgent, saveAsTemplate } = useAgent();

  if (!currentAgent) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No Agent Selected
          </h2>
          <p className="text-gray-600">Create a new agent or select one from the list</p>
        </div>
      </div>
    );
  }

  return (
    <AgentForm
      agent={currentAgent}
      onSave={saveAgent}
      onSaveAsTemplate={saveAsTemplate}
    />
  );
};