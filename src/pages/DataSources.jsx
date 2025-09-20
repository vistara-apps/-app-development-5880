import React, { useState } from 'react';
import { Plus, CheckCircle, AlertCircle, Settings } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';

const DataSources = () => {
  const [connections, setConnections] = useState([
    {
      id: 1,
      name: 'Google Analytics 4',
      type: 'analytics',
      status: 'connected',
      lastSync: '2 minutes ago',
      icon: '📊',
      metrics: ['Users', 'Sessions', 'Conversions']
    },
    {
      id: 2,
      name: 'Mixpanel',
      type: 'product',
      status: 'connected',
      lastSync: '5 minutes ago',
      icon: '📈',
      metrics: ['Events', 'Funnels', 'Retention']
    },
    {
      id: 3,
      name: 'Amplitude',
      type: 'product',
      status: 'error',
      lastSync: '2 hours ago',
      icon: '📉',
      metrics: ['User Journeys', 'Cohorts']
    }
  ]);

  const availableSources = [
    {
      name: 'Hotjar',
      type: 'user-research',
      icon: '🔥',
      description: 'Heatmaps and user session recordings'
    },
    {
      name: 'Intercom',
      type: 'support',
      icon: '💬',
      description: 'Customer support and feedback data'
    },
    {
      name: 'Salesforce',
      type: 'crm',
      icon: '☁️',
      description: 'Customer relationship management data'
    },
    {
      name: 'Stripe',
      type: 'payments',
      icon: '💳',
      description: 'Payment and revenue analytics'
    }
  ];

  const connectDataSource = (source) => {
    const newConnection = {
      id: connections.length + 1,
      name: source.name,
      type: source.type,
      status: 'connected',
      lastSync: 'Just now',
      icon: source.icon,
      metrics: ['Data imported']
    };
    setConnections([...connections, newConnection]);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-dark-textPrimary">Data Sources</h1>
          <p className="text-dark-textSecondary mt-2">Connect your analytics platforms for unified insights</p>
        </div>
      </div>

      {/* Connected Sources */}
      <DashboardCard title="Connected Sources">
        <div className="space-y-4">
          {connections.map((connection) => (
            <div key={connection.id} className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
              <div className="flex items-center gap-4">
                <div className="text-2xl">{connection.icon}</div>
                <div>
                  <h4 className="font-medium text-dark-textPrimary">{connection.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    {connection.status === 'connected' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm ${
                      connection.status === 'connected' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {connection.status === 'connected' ? 'Connected' : 'Connection Error'}
                    </span>
                    <span className="text-dark-textSecondary text-sm">
                      • Last sync: {connection.lastSync}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    {connection.metrics.map((metric, index) => (
                      <span key={index} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button className="p-2 text-dark-textSecondary hover:text-dark-textPrimary transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* Available Sources */}
      <DashboardCard title="Available Data Sources">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableSources.map((source, index) => (
            <div key={index} className="p-4 bg-dark-bg rounded-lg border border-dark-border hover:border-primary/30 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{source.icon}</div>
                  <div>
                    <h4 className="font-medium text-dark-textPrimary">{source.name}</h4>
                    <p className="text-sm text-dark-textSecondary mt-1">{source.description}</p>
                    <span className="text-xs bg-dark-surface text-dark-textSecondary px-2 py-1 rounded-full mt-2 inline-block">
                      {source.type}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => connectDataSource(source)}
                  className="flex items-center gap-1 bg-primary hover:bg-primary/90 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* Data Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard title="Data Volume">
          <div className="text-center py-6">
            <div className="text-3xl font-bold text-primary">2.4M</div>
            <div className="text-dark-textSecondary text-sm mt-1">Events collected</div>
            <div className="text-green-400 text-sm mt-2">+15% this month</div>
          </div>
        </DashboardCard>

        <DashboardCard title="Sync Status">
          <div className="text-center py-6">
            <div className="text-3xl font-bold text-green-400">98.5%</div>
            <div className="text-dark-textSecondary text-sm mt-1">Uptime</div>
            <div className="text-dark-textSecondary text-sm mt-2">Last 30 days</div>
          </div>
        </DashboardCard>

        <DashboardCard title="Active Sources">
          <div className="text-center py-6">
            <div className="text-3xl font-bold text-accent">{connections.filter(c => c.status === 'connected').length}</div>
            <div className="text-dark-textSecondary text-sm mt-1">Connected</div>
            <div className="text-dark-textSecondary text-sm mt-2">Out of {connections.length} total</div>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
};

export default DataSources;