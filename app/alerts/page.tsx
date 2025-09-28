'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AlertsList } from '../components/AlertsList';
import { generateMockData } from '@/lib/utils';
import { Plus, Filter } from 'lucide-react';

export default function AlertsPage() {
  const [data, setData] = useState(generateMockData());
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const handleToggleAlert = (alertId: string) => {
    setData(prev => ({
      ...prev,
      alerts: prev.alerts.map(alert =>
        alert.alertId === alertId
          ? { ...alert, isActive: !alert.isActive }
          : alert
      )
    }));
  };

  const filteredAlerts = data.alerts.filter(alert => {
    if (filter === 'active') return alert.isActive;
    if (filter === 'inactive') return !alert.isActive;
    return true;
  });

  return (
    <AppShell currentPage="alerts">
      <div className="p-6 pb-20 lg:pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Alerts</h1>
            <p className="text-text-secondary">
              Manage your price and market alerts
            </p>
          </div>
          
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Create Alert</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-4 mb-6">
          <Filter className="w-5 h-5 text-text-secondary" />
          <div className="flex space-x-2">
            {(['all', 'active', 'inactive'] as const).map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === filterOption
                    ? 'bg-accent text-black'
                    : 'bg-surface text-text-secondary hover:text-text-primary'
                }`}
              >
                {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Alerts List */}
        <AlertsList 
          alerts={filteredAlerts} 
          onToggleAlert={handleToggleAlert}
        />

        {filteredAlerts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary mb-4">No alerts found</p>
            <button className="btn-outline">
              Create Your First Alert
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
