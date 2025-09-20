import React from 'react';
import { Plus, Target, TrendingUp, Users, Database, Zap } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import MetricCard from '../components/MetricCard';
import AreaChart from '../components/charts/AreaChart';
import BarChart from '../components/charts/BarChart';

const Dashboard = () => {
  const analyticsData = [
    { name: 'Jan', decisions: 12, confidence: 85 },
    { name: 'Feb', decisions: 19, confidence: 78 },
    { name: 'Mar', decisions: 15, confidence: 92 },
    { name: 'Apr', decisions: 27, confidence: 88 },
    { name: 'May', decisions: 22, confidence: 94 },
    { name: 'Jun', decisions: 31, confidence: 89 },
  ];

  const frameworkData = [
    { name: 'RICE', usage: 45 },
    { name: 'ICE', usage: 32 },
    { name: 'SWOT', usage: 28 },
    { name: 'Kano', usage: 18 },
    { name: 'Value vs Effort', usage: 15 },
  ];

  const recentDecisions = [
    {
      id: 1,
      title: 'Mobile App Redesign',
      framework: 'RICE',
      confidence: 92,
      status: 'completed',
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'Payment Gateway Integration',
      framework: 'ICE',
      confidence: 87,
      status: 'in-progress',
      date: '2024-01-14'
    },
    {
      id: 3,
      title: 'User Onboarding Flow',
      framework: 'SWOT',
      confidence: 94,
      status: 'completed',
      date: '2024-01-12'
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-dark-textPrimary">Dashboard</h1>
          <p className="text-dark-textSecondary mt-2">AI-powered insights for smarter product decisions</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Plus className="w-4 h-4" />
          New Decision
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Decisions Made"
          value="127"
          change="+12%"
          trend="up"
          icon={Target}
        />
        <MetricCard
          title="Avg Confidence"
          value="89%"
          change="+5%"
          trend="up"
          icon={TrendingUp}
        />
        <MetricCard
          title="Team Members"
          value="24"
          change="+3"
          trend="up"
          icon={Users}
        />
        <MetricCard
          title="Data Sources"
          value="8"
          change="+2"
          trend="up"
          icon={Database}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Decision Trends" glowing>
          <AreaChart data={analyticsData} dataKey="decisions" color="#3B82F6" />
        </DashboardCard>
        
        <DashboardCard title="Framework Usage">
          <BarChart data={frameworkData} dataKey="usage" color="#F59E0B" />
        </DashboardCard>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardCard title="Recent Decisions">
            <div className="space-y-4">
              {recentDecisions.map((decision) => (
                <div key={decision.id} className="flex items-center justify-between p-4 bg-dark-surface rounded-lg border border-dark-border">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-dark-textPrimary">{decision.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-dark-textSecondary">
                        <span>{decision.framework}</span>
                        <span>•</span>
                        <span>{decision.confidence}% confidence</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      decision.status === 'completed' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-accent/20 text-accent'
                    }`}>
                      {decision.status === 'completed' ? 'Completed' : 'In Progress'}
                    </span>
                    <p className="text-xs text-dark-textSecondary mt-1">{decision.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        <DashboardCard title="AI Insights" variant="highlight">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-accent" />
              </div>
              <div>
                <h4 className="font-medium text-dark-textPrimary">High-Impact Opportunity</h4>
                <p className="text-sm text-dark-textSecondary mt-1">
                  Your mobile conversion rate could improve by 23% with the proposed UX changes.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-dark-textPrimary">Trending Pattern</h4>
                <p className="text-sm text-dark-textSecondary mt-1">
                  RICE framework decisions show 15% higher success rates this quarter.
                </p>
              </div>
            </div>
            
            <button className="w-full mt-4 bg-dark-surface hover:bg-dark-border text-dark-textPrimary px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-dark-border">
              View All Insights
            </button>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
};

export default Dashboard;