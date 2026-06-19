import React, { useState } from 'react';
import { Agent, Skill } from '../types/agent';
import { Plus, Trash2 } from 'lucide-react';
import { generateId } from '../utils/validation';

interface SkillsManagerProps {
  agent: Agent;
  onChange: (agent: Agent) => void;
}

const DEFAULT_SKILLS = [
  { name: 'Answer Questions', description: 'Respond to user inquiries' },
  { name: 'Generate Content', description: 'Create text-based content' },
  { name: 'Data Analysis', description: 'Analyze and interpret data' },
  { name: 'Code Generation', description: 'Write and explain code' },
  { name: 'Summarization', description: 'Summarize long content' },
];

export const SkillsManager: React.FC<SkillsManagerProps> = ({ agent, onChange }) => {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillDesc, setNewSkillDesc] = useState('');

  const addSkill = (name: string, description: string) => {
    const skill: Skill = {
      id: generateId(),
      name,
      description,
      enabled: true,
    };
    onChange({ ...agent, skills: [...agent.skills, skill] });
    setNewSkillName('');
    setNewSkillDesc('');
  };

  const removeSkill = (skillId: string) => {
    onChange({
      ...agent,
      skills: agent.skills.filter(s => s.id !== skillId),
    });
  };

  const toggleSkill = (skillId: string) => {
    onChange({
      ...agent,
      skills: agent.skills.map(s =>
        s.id === skillId ? { ...s, enabled: !s.enabled } : s
      ),
    });
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900">Skills & Abilities</h2>

      <div className="space-y-3">
        <p className="text-sm text-gray-600">Quick add popular skills:</p>
        <div className="grid grid-cols-2 gap-2">
          {DEFAULT_SKILLS.map((skill) => (
            <button
              key={skill.name}
              onClick={() => addSkill(skill.name, skill.description)}
              className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm font-medium transition"
            >
              + {skill.name}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t pt-6">
        <p className="text-sm font-medium text-gray-700 mb-3">Or add custom skill:</p>
        <div className="space-y-3">
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            placeholder="Skill name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            value={newSkillDesc}
            onChange={(e) => setNewSkillDesc(e.target.value)}
            placeholder="Skill description"
            rows={2}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => addSkill(newSkillName, newSkillDesc)}
            disabled={!newSkillName.trim()}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium flex items-center justify-center gap-2"
          >
            <Plus size={18} /> Add Skill
          </button>
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="font-semibold text-gray-900 mb-3">
          Current Skills ({agent.skills.length})
        </h3>
        {agent.skills.length === 0 ? (
          <p className="text-gray-500 text-sm">No skills added yet</p>
        ) : (
          <div className="space-y-2">
            {agent.skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300"
              >
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="checkbox"
                    checked={skill.enabled}
                    onChange={() => toggleSkill(skill.id)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{skill.name}</p>
                    <p className="text-sm text-gray-600">{skill.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeSkill(skill.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};