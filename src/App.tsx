import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { Irrigation } from './components/Irrigation';
import { History } from './components/History';
import { Alerts } from './components/Alerts';
import { Material } from './components/Material';
import { Profile } from './components/Profile';
import { Login } from './components/Login';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'irrigation':
        return <Irrigation />;
      case 'history':
        return <History />;
      case 'alerts':
        return <Alerts />;
      case 'material':
        return <Material />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard';
      case 'irrigation': return 'Irrigation Control';
      case 'history': return 'Analytics & History';
      case 'alerts': return 'Alerts & Configuration';
      case 'material': return 'Material & Fleet';
      case 'profile': return 'User Profile';
      default: return 'Dashboard';
    }
  };

  const getBadge = () => {
    if (activeTab === 'alerts') return '2 Active Alerts';
    if (activeTab === 'material') return 'Hardware Update';
    return undefined;
  };

  return (
    <div className="flex min-h-screen bg-[#f9f9f9]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow ml-64 p-10 custom-scrollbar overflow-y-auto h-screen technical-grid">
        <TopBar title={getTitle()} badge={getBadge()} />
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
