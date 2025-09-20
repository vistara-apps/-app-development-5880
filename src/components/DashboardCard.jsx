import React from 'react';

const DashboardCard = ({ 
  title, 
  children, 
  className = '', 
  action,
  variant = 'default',
  glowing = false 
}) => {
  const baseClasses = 'glass-effect rounded-xl p-6 transition-all duration-200 hover:shadow-dark-card';
  const variantClasses = {
    default: '',
    highlight: 'border-primary/30 bg-primary/5',
  };
  
  const glowClasses = glowing ? 'glow-border' : '';

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${glowClasses} ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          {title && (
            <h3 className="text-lg font-semibold text-dark-textPrimary">{title}</h3>
          )}
          {action && action}
        </div>
      )}
      {children}
    </div>
  );
};

export default DashboardCard;