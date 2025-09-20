import React, { useState } from 'react';
import { Save, User, Bell, Shield, Palette, Database } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    profile: {
      name: 'Sarah Chen',
      email: 'sarah.chen@company.com',
      role: 'Product Manager',
      team: 'Growth Team'
    },
    notifications: {
      emailDecisions: true,
      emailInsights: true,
      pushNotifications: false,
      weeklyDigest: true
    },
    privacy: {
      dataSharing: false,
      analytics: true,
      cookieConsent: true
    },
    appearance: {
      theme: 'dark',
      language: 'en',
      timezone: 'UTC-8'
    }
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'data', label: 'Data & Export', icon: Database }
  ];

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-dark-textPrimary mb-2">Full Name</label>
          <input
            type="text"
            value={settings.profile.name}
            onChange={(e) => updateSetting('profile', 'name', e.target.value)}
            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-dark-textPrimary mb-2">Email</label>
          <input
            type="email"
            value={settings.profile.email}
            onChange={(e) => updateSetting('profile', 'email', e.target.value)}
            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-dark-textPrimary mb-2">Role</label>
          <input
            type="text"
            value={settings.profile.role}
            onChange={(e) => updateSetting('profile', 'role', e.target.value)}
            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-dark-textPrimary mb-2">Team</label>
          <select
            value={settings.profile.team}
            onChange={(e) => updateSetting('profile', 'team', e.target.value)}
            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Growth Team">Growth Team</option>
            <option value="Product Team">Product Team</option>
            <option value="Engineering Team">Engineering Team</option>
            <option value="Design Team">Design Team</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      {Object.entries(settings.notifications).map(([key, value]) => (
        <div key={key} className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-dark-textPrimary">
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </h4>
            <p className="text-sm text-dark-textSecondary">
              {key === 'emailDecisions' && 'Get notified when decisions are made or updated'}
              {key === 'emailInsights' && 'Receive AI-generated insights and recommendations'}
              {key === 'pushNotifications' && 'Browser notifications for important updates'}
              {key === 'weeklyDigest' && 'Weekly summary of decisions and insights'}
            </p>
          </div>
          <button
            onClick={() => updateSetting('notifications', key, !value)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              value ? 'bg-primary' : 'bg-dark-border'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                value ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      {Object.entries(settings.privacy).map(([key, value]) => (
        <div key={key} className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-dark-textPrimary">
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </h4>
            <p className="text-sm text-dark-textSecondary">
              {key === 'dataSharing' && 'Allow anonymous usage data to improve the platform'}
              {key === 'analytics' && 'Enable detailed analytics and tracking'}
              {key === 'cookieConsent' && 'Accept cookies for better user experience'}
            </p>
          </div>
          <button
            onClick={() => updateSetting('privacy', key, !value)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              value ? 'bg-primary' : 'bg-dark-border'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                value ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-dark-textPrimary mb-2">Theme</label>
        <select
          value={settings.appearance.theme}
          onChange={(e) => updateSetting('appearance', 'theme', e.target.value)}
          className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="auto">Auto</option>
        </select>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-dark-textPrimary mb-2">Language</label>
        <select
          value={settings.appearance.language}
          onChange={(e) => updateSetting('appearance', 'language', e.target.value)}
          className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
        </select>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-dark-textPrimary mb-2">Timezone</label>
        <select
          value={settings.appearance.timezone}
          onChange={(e) => updateSetting('appearance', 'timezone', e.target.value)}
          className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="UTC-8">Pacific Time (UTC-8)</option>
          <option value="UTC-5">Eastern Time (UTC-5)</option>
          <option value="UTC+0">UTC</option>
          <option value="UTC+1">Central European Time (UTC+1)</option>
        </select>
      </div>
    </div>
  );

  const renderDataSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-3 rounded-lg font-medium transition-colors">
          <Database className="w-4 h-4" />
          Export All Data
        </button>
        
        <button className="flex items-center justify-center gap-2 bg-dark-bg hover:bg-dark-border text-dark-textPrimary px-4 py-3 rounded-lg font-medium transition-colors border border-dark-border">
          <Database className="w-4 h-4" />
          Export Decisions
        </button>
      </div>
      
      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <h4 className="font-medium text-accent mb-2">Data Retention</h4>
        <p className="text-sm text-dark-textSecondary">
          Your data is retained for analysis and compliance purposes. You can request data deletion at any time.
        </p>
      </div>
      
      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
        <h4 className="font-medium text-red-400 mb-2">Danger Zone</h4>
        <p className="text-sm text-dark-textSecondary mb-3">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileSettings();
      case 'notifications': return renderNotificationSettings();
      case 'privacy': return renderPrivacySettings();
      case 'appearance': return renderAppearanceSettings();
      case 'data': return renderDataSettings();
      default: return renderProfileSettings();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-dark-textPrimary">Settings</h1>
          <p className="text-dark-textSecondary mt-2">Manage your account and preferences</p>
        </div>
        <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <DashboardCard>
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-dark-textSecondary hover:text-dark-textPrimary hover:bg-dark-surface'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </DashboardCard>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <DashboardCard title={tabs.find(tab => tab.id === activeTab)?.label}>
            {renderContent()}
          </DashboardCard>
        </div>
      </div>
    </div>
  );
};

export default Settings;