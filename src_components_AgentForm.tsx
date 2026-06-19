import React, { useState } from 'react';
import { Agent } from '../types/agent';
import { BasicInfo } from './BasicInfo';
import { SkillsManager } from './SkillsManager';
import { IntegrationsManager } from './IntegrationsManager';
import { ToneSettings } from './ToneSettings';
import { AdvancedOptions } from './AdvancedOptions';
import { TestPanel } from './TestPanel';
import { Save, Download } from 'lucide-react';
import {
  validateAgentName,
  validateTemperature,
  validateMaxTokens,
  validateSystemPrompt,
} from '../utils/validation';

interface AgentFormProps {
  agent: Agent;
  onSave: (agent: Agent) => void;
  onSaveAsTemplate: (agent: Agent, templateName: string) => void;
}

export const AgentForm: React.FC<AgentFormProps> = ({
  agent,
  onSave,
  onSaveAsTemplate,
}) => {
  const [currentAgent, setCurrentAgent] = useState(agent);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [templateName, setTemplateName] = useState('');

  const handleValidation = (): boolean => {
    const newErrors: Record<string, string> = {};

    const nameError = validateAgentName(currentAgent.name);
    if (nameError) newErrors.name = nameError;

    const tempError = validateTemperature(currentAgent.temperature);
    if (tempError) newErrors.temperature = tempError;

    const tokensError = validateMaxTokens(currentAgent.maxTokens);
    if (tokensError) newErrors.maxTokens = tokensError;

    const promptError = validateSystemPrompt(currentAgent.systemPrompt);
    if (promptError) newErrors.systemPrompt = promptError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (handleValidation()) {
      onSave(currentAgent);
      alert('Agent saved successfully!');
    }
  };

  const handleSaveAsTemplate = () => {
    if (!templateName.trim()) {
      alert('Please enter a template name');
      return;
    }
    onSaveAsTemplate(currentAgent, templateName);
    setShowTemplateDialog(false);
    setTemplateName('');
    alert('Saved as template!');
  };

  const handleExport = () => {
    const json = JSON.stringify(currentAgent, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentAgent.name}-agent.json`;
    a.click();
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-100 p-6 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{currentAgent.name}</h1>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
          >
            <Save size={18} /> Save Agent
          </button>
          <button
            onClick={handleExport}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
          >
            <Download size={18} /> Export
          </button>
          <button
            onClick={() => setShowTemplateDialog(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium"
          >
            Save as Template
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <BasicInfo
            agent={currentAgent}
            onChange={setCurrentAgent}
            errors={errors}
          />
          <SkillsManager agent={currentAgent} onChange={setCurrentAgent} />
          <IntegrationsManager agent={currentAgent} onChange={setCurrentAgent} />
          <ToneSettings
            agent={currentAgent}
            onChange={setCurrentAgent}
            errors={errors}
          />
          <AdvancedOptions agent={currentAgent} onChange={setCurrentAgent} />
        </div>

        <div className="lg:col-span-1">
          <TestPanel agent={currentAgent} />
        </div>
      </div>

      {showTemplateDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Save as Template
            </h2>
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Enter template name..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 mb-4"
              autoFocus
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowTemplateDialog(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAsTemplate}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};