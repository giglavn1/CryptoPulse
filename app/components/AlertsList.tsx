'use client';

import { Alert } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Bell, BellOff, TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface AlertsListProps {
  alerts: Alert[];
  onToggleAlert?: (alertId: string) => void;
}

export function AlertsList({ alerts, onToggleAlert }: AlertsListProps) {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'price':
        return TrendingUp;
      case 'volume':
        return Activity;
      case 'event':
        return Bell;
      default:
        return Bell;
    }
  };

  const getConditionText = (condition: Alert['condition'], value: number) => {
    switch (condition) {
      case 'above':
        return `rises above ${formatCurrency(value)}`;
      case 'below':
        return `falls below ${formatCurrency(value)}`;
      case 'change':
        return `changes by ${value}%`;
      default:
        return `reaches ${formatCurrency(value)}`;
    }
  };

  return (
    <div className="space-y-4">
      {alerts.map((alert) => {
        const IconComponent = getAlertIcon(alert.type);
        
        return (
          <div
            key={alert.alertId}
            className="glass-card p-4 hover:bg-surface/90 transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  alert.isActive ? 'bg-accent/20 text-accent' : 'bg-gray-600/20 text-gray-400'
                }`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                
                <div>
                  <h3 className="font-semibold text-text-primary">
                    {alert.symbol} {alert.type} Alert
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Notify when {alert.symbol} {getConditionText(alert.condition, alert.value)}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onToggleAlert?.(alert.alertId)}
                className={`p-2 rounded-lg transition-colors ${
                  alert.isActive 
                    ? 'bg-accent/20 text-accent hover:bg-accent/30' 
                    : 'bg-gray-600/20 text-gray-400 hover:bg-gray-600/30'
                }`}
              >
                {alert.isActive ? (
                  <Bell className="w-5 h-5" />
                ) : (
                  <BellOff className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
