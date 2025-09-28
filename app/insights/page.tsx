'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AIInsights } from '../components/AIInsights';
import { generateMockData } from '@/lib/utils';
import { RefreshCw, Zap } from 'lucide-react';

export default function InsightsPage() {
  const [data, setData] = useState(generateMockData());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setData(generateMockData());
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <AppShell currentPage="insights">
      <div className="p-6 pb-20 lg:pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center">
              AI Market Insights
              <Zap className="w-8 h-8 ml-2 text-accent animate-pulse" />
            </h1>
            <p className="text-text-secondary">
              AI-powered market analysis and predictions
            </p>
          </div>
          
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-outline flex items-center space-x-2"
          >
            <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Pro Feature Banner */}
        <div className="glass-card p-6 mb-8 border-gradient">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Unlock Advanced AI Insights
              </h3>
              <p className="text-text-secondary">
                Get deeper market analysis, custom signals, and real-time predictions with CryptoPulse Pro
              </p>
            </div>
            <button className="btn-primary">
              Upgrade to Pro
            </button>
          </div>
        </div>

        {/* AI Insights */}
        <AIInsights insights={data.insights} />
      </div>
    </AppShell>
  );
}
