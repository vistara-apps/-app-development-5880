import React, { useState } from 'react';
import { Plus, Star, Users, TrendingUp } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';

const Frameworks = () => {
  const [selectedFramework, setSelectedFramework] = useState(null);

  const frameworks = [
    {
      id: 'rice',
      name: 'RICE',
      description: 'Reach, Impact, Confidence, Effort scoring framework',
      category: 'Prioritization',
      usage: 85,
      rating: 4.8,
      users: 1247,
      fields: [
        { name: 'Reach', description: 'How many people will this impact?', type: 'number' },
        { name: 'Impact', description: 'How much will this impact each person?', type: 'scale', options: [1, 2, 3, 4, 5] },
        { name: 'Confidence', description: 'How confident are you in your estimates?', type: 'percentage' },
        { name: 'Effort', description: 'How much effort will this require?', type: 'number' }
      ]
    },
    {
      id: 'ice',
      name: 'ICE',
      description: 'Impact, Confidence, Ease scoring framework',
      category: 'Prioritization',
      usage: 72,
      rating: 4.6,
      users: 934,
      fields: [
        { name: 'Impact', description: 'Potential business impact', type: 'scale', options: [1, 2, 3, 4, 5] },
        { name: 'Confidence', description: 'Confidence in success', type: 'scale', options: [1, 2, 3, 4, 5] },
        { name: 'Ease', description: 'Ease of implementation', type: 'scale', options: [1, 2, 3, 4, 5] }
      ]
    },
    {
      id: 'swot',
      name: 'SWOT Analysis',
      description: 'Strengths, Weaknesses, Opportunities, Threats analysis',
      category: 'Strategic',
      usage: 64,
      rating: 4.4,
      users: 782,
      fields: [
        { name: 'Strengths', description: 'Internal positive factors', type: 'text' },
        { name: 'Weaknesses', description: 'Internal negative factors', type: 'text' },
        { name: 'Opportunities', description: 'External positive factors', type: 'text' },
        { name: 'Threats', description: 'External negative factors', type: 'text' }
      ]
    },
    {
      id: 'kano',
      name: 'Kano Model',
      description: 'Customer satisfaction vs feature implementation',
      category: 'Customer',
      usage: 41,
      rating: 4.2,
      users: 523,
      fields: [
        { name: 'Must-have', description: 'Basic expectations', type: 'text' },
        { name: 'Performance', description: 'Linear satisfaction', type: 'text' },
        { name: 'Attractive', description: 'Delight factors', type: 'text' }
      ]
    }
  ];

  const FrameworkModal = ({ framework, onClose }) => {
    const [formData, setFormData] = useState({});

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Framework submission:', formData);
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-dark-surface border border-dark-border rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
          <div className="p-6 border-b border-dark-border">
            <h2 className="text-2xl font-bold text-dark-textPrimary">{framework.name} Framework</h2>
            <p className="text-dark-textSecondary mt-1">{framework.description}</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {framework.fields.map((field, index) => (
              <div key={index}>
                <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                  {field.name}
                </label>
                <p className="text-xs text-dark-textSecondary mb-3">{field.description}</p>
                
                {field.type === 'text' && (
                  <textarea
                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={3}
                    placeholder={`Enter ${field.name.toLowerCase()}...`}
                    onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                  />
                )}
                
                {field.type === 'number' && (
                  <input
                    type="number"
                    className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder={`Enter ${field.name.toLowerCase()}...`}
                    onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                  />
                )}
                
                {field.type === 'percentage' && (
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      className="flex-1"
                      onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                    />
                    <span className="text-dark-textPrimary font-medium w-12 text-right">
                      {formData[field.name] || 0}%
                    </span>
                  </div>
                )}
                
                {field.type === 'scale' && (
                  <div className="flex gap-2">
                    {field.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`w-12 h-12 rounded-lg border-2 font-medium transition-all ${
                          formData[field.name] === option
                            ? 'border-primary bg-primary text-white'
                            : 'border-dark-border text-dark-textSecondary hover:border-primary/50'
                        }`}
                        onClick={() => setFormData(prev => ({ ...prev, [field.name]: option }))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Calculate & Save
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-dark-bg border border-dark-border text-dark-textPrimary rounded-lg font-medium hover:bg-dark-border transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-dark-textPrimary">Decision Frameworks</h1>
          <p className="text-dark-textSecondary mt-2">Structured approaches to make better product decisions</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Plus className="w-4 h-4" />
          Create Custom Framework
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {frameworks.map((framework) => (
          <DashboardCard key={framework.id} className="cursor-pointer hover:border-primary/30 transition-all">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-dark-textPrimary">{framework.name}</h3>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                    {framework.category}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-accent fill-current" />
                  <span className="text-sm font-medium text-dark-textPrimary">{framework.rating}</span>
                </div>
              </div>
              
              <p className="text-dark-textSecondary text-sm">{framework.description}</p>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-dark-textSecondary">Usage</span>
                  <span className="text-dark-textPrimary font-medium">{framework.usage}%</span>
                </div>
                <div className="w-full bg-dark-bg rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${framework.usage}%` }}
                  ></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-dark-textSecondary">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{framework.users} users</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-400">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">Popular</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setSelectedFramework(framework)}
                className="w-full bg-dark-bg hover:bg-dark-border text-dark-textPrimary px-4 py-2 rounded-lg font-medium transition-colors border border-dark-border"
              >
                Use Framework
              </button>
            </div>
          </DashboardCard>
        ))}
      </div>

      {selectedFramework && (
        <FrameworkModal
          framework={selectedFramework}
          onClose={() => setSelectedFramework(null)}
        />
      )}
    </div>
  );
};

export default Frameworks;