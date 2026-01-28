
import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  return (
    <div className="flex flex-col h-screen w-full text-slate-700">
      {/* Header occupies full top area */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar with toggle capability */}
        <Sidebar 
          isExpanded={isSidebarExpanded} 
          onToggle={toggleSidebar} 
        />

        {/* Main Content Area - Scrollable */}
        <main className="flex-1 overflow-auto bg-white border-l border-gray-200">
          <MainContent />
        </main>
      </div>
    </div>
  );
};

export default App;
