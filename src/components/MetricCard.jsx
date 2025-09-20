import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MetricCard = ({ title, value, change, trend, icon: Icon }) => {
  const isPositive = trend === 'up';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  
  return (
    <DashboardCard className="relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-dark-textSecondary text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-dark-textPrimary mt-1">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendIcon className={`w-4 h-4 ${isPositive ? 'text-green-500' : 'text-red-500'}`} />
            <span className={`text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
              {change}
            </span>
          </div>
        </div>
        {Icon && (
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        )}
      </div>
    </DashboardCard>
  );
};

export default MetricCard;