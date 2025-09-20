import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Frameworks from './pages/Frameworks';
import DataSources from './pages/DataSources';
import Decisions from './pages/Decisions';
import Settings from './pages/Settings';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'frameworks':
        return <Frameworks />;
      case 'data-sources':
        return <DataSources />;
      case 'decisions':
        return <Decisions />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen dashboard-gradient">
      <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
        {renderPage()}
      </AppShell>
    </div>
  );
}

export default App;