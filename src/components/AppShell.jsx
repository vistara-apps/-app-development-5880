import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Database, 
  GitBranch, 
  Target,
  Bell,
  User,
  Search
} from 'lucide-react';

const AppShell = ({ children, currentPage, onPageChange }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'decisions', label: 'Decisions', icon: Target },
    { id: 'frameworks', label: 'Frameworks', icon: GitBranch },
    { id: 'data-sources', label: 'Data Sources', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 glass-effect border-r">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-dark-textPrimary">DeciSmart</h1>
          </div>
          
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                    currentPage === item.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'text-dark-textSecondary hover:bg-dark-surface hover:text-dark-textPrimary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="glass-effect border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-textSecondary w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search decisions, frameworks..."
                  className="bg-dark-surface border border-dark-border rounded-lg pl-10 pr-4 py-2 text-sm text-dark-textPrimary placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-dark-textSecondary hover:text-dark-textPrimary transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-dark-textPrimary">Sarah Chen</p>
                  <p className="text-xs text-dark-textSecondary">Product Manager</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;