import React, { useEffect } from 'react';
import { AgentProvider, useAgent } from './context/AgentContext';
import { Sidebar } from './components/Sidebar';
import { CreatorPage } from './pages/CreatorPage';
import { saveAgentsToStorage, loadAgentsFromStorage } from './utils/storage';

function AppContent() {
  const { agents, currentAgent, createAgent, loadAgent, deleteAgent, setCurrentAgent } = useAgent();

  useEffect(() => {
    const savedAgents = loadAgentsFromStorage();
    if (savedAgents.length > 0) {
      // Load saved agents into state
      // Note: This would require adding a bulk load function to context
    }
  }, []);

  useEffect(() => {
    if (agents.length > 0) {
      saveAgentsToStorage(agents);
    }
  }, [agents]);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        agents={agents}
        currentAgent={currentAgent}
        onCreateNew={createAgent}
        onSelectAgent={setCurrentAgent}
        onDeleteAgent={deleteAgent}
      />
      <CreatorPage />
    </div>
  );
}

function App() {
  return (
    <AgentProvider>
      <AppContent />
    </AgentProvider>
  );
}

export default App;