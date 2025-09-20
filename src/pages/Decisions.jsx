import React, { useState } from 'react';
import { Plus, Filter, Calendar, Target, TrendingUp } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';

const Decisions = () => {
  const [filter, setFilter] = useState('all');

  const decisions = [
    {
      id: 1,
      title: 'Mobile App Redesign',
      description: 'Complete overhaul of mobile user interface',
      framework: 'RICE',
      status: 'completed',
      confidence: 92,
      impact: 'high',
      effort: 'large',
      date: '2024-01-15',
      author: 'Sarah Chen',
      outcome: 'Increased mobile conversion by 34%'
    },
    {
      id: 2,
      title: 'Payment Gateway Integration',
      description: 'Add support for Apple Pay and Google Pay',
      framework: 'ICE',
      status: 'in-progress',
      confidence: 87,
      impact: 'medium',
      effort: 'medium',
      date: '2024-01-14',
      author: 'Mike Johnson',
      outcome: null
    },
    {
      id: 3,
      title: 'User Onboarding Flow',
      description: 'Simplify the new user registration process',
      framework: 'SWOT',
      status: 'completed',
      confidence: 94,
      impact: 'high',
      effort: 'small',
      date: '2024-01-12',
      author: 'Emily Davis',
      outcome: 'Reduced drop-off rate by 28%'
    },
    {
      id: 4,
      title: 'Dark Mode Implementation',
      description: 'Add dark theme option to the application',
      framework: 'Kano',
      status: 'planning',
      confidence: 76,
      impact: 'low',
      effort: 'small',
      date: '2024-01-10',
      author: 'David Wilson',
      outcome: null
    }
  ];

  const filteredDecisions = filter === 'all' 
    ? decisions 
    : decisions.filter(d => d.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'in-progress': return 'bg-accent/20 text-accent';
      case 'planning': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-green-400';
      case 'medium': return 'text-accent';
      case 'low': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-dark-textPrimary">Decisions</h1>
          <p className="text-dark-textSecondary mt-2">Track and manage your product decisions</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Plus className="w-4 h-4" />
          New Decision
        </button>
      </div>

      {/* Filters */}
      <DashboardCard>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-dark-textSecondary" />
            <span className="text-sm font-medium text-dark-textPrimary">Filter by status:</span>
          </div>
          <div className="flex gap-2">
            {['all', 'completed', 'in-progress', 'planning'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-primary text-white'
                    : 'bg-dark-surface text-dark-textSecondary hover:text-dark-textPrimary border border-dark-border'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </DashboardCard>

      {/* Decisions List */}
      <div className="space-y-4">
        {filteredDecisions.map((decision) => (
          <DashboardCard key={decision.id} className="hover:border-primary/30 cursor-pointer">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-dark-textPrimary">{decision.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(decision.status)}`}>
                      {decision.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-dark-textSecondary text-sm mb-3">{decision.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Target className="w-4 h-4 text-primary" />
                      <span className="text-dark-textSecondary">Framework:</span>
                      <span className="text-dark-textPrimary font-medium">{decision.framework}</span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-dark-textSecondary">Confidence:</span>
                      <span className="text-dark-textPrimary font-medium">{decision.confidence}%</span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <span className="text-dark-textSecondary">Impact:</span>
                      <span className={`font-medium ${getImpactColor(decision.impact)}`}>
                        {decision.impact}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-dark-textSecondary" />
                      <span className="text-dark-textSecondary">{decision.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-dark-textSecondary">By {decision.author}</p>
                  {decision.outcome && (
                    <div className="mt-2 p-2 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <p className="text-xs text-green-400 font-medium">Outcome</p>
                      <p className="text-xs text-green-300">{decision.outcome}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-dark-border">
                <div className="flex gap-2">
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                    {decision.framework}
                  </span>
                  <span className="text-xs bg-dark-surface text-dark-textSecondary px-2 py-1 rounded-full">
                    {decision.effort} effort
                  </span>
                </div>
                
                <div className="flex gap-2">
                  <button className="text-sm text-primary hover:text-primary/80 font-medium">
                    View Details
                  </button>
                  <button className="text-sm text-dark-textSecondary hover:text-dark-textPrimary">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>

      {filteredDecisions.length === 0 && (
        <DashboardCard className="text-center py-12">
          <Target className="w-12 h-12 text-dark-textSecondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-dark-textPrimary mb-2">
            No decisions found
          </h3>
          <p className="text-dark-textSecondary mb-4">
            {filter === 'all' 
              ? "Start making data-driven decisions with AI-powered frameworks"
              : `No decisions with status "${filter.replace('-', ' ')}" found`
            }
          </p>
          <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Create Your First Decision
          </button>
        </DashboardCard>
      )}
    </div>
  );
};

export default Decisions;