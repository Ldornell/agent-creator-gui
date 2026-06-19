import React, { useState } from 'react';
import { Agent } from '../types/agent';
import { Send } from 'lucide-react';

interface TestPanelProps {
  agent: Agent;
}

interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
}

export const TestPanel: React.FC<TestPanelProps> = ({ agent }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate agent response
    setTimeout(() => {
      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: `[${agent.name}] This is a simulated response. Configure your agent to connect to a real API.`,
      };
      setMessages((prev) => [...prev, agentMessage]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col h-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Test Agent</h2>

      <div className="flex-1 border border-gray-300 rounded-lg mb-4 overflow-y-auto bg-gray-50 p-4 space-y-3">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Start a conversation to test {agent.name}
          </p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-900'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg">
              <p className="text-sm animate-pulse">Thinking...</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <button
          onClick={handleSendMessage}
          disabled={isLoading || !inputValue.trim()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};