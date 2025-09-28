'use client';

import { useEffect, useState } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar, Identity } from '@coinbase/onchainkit/identity';
import { AppShell } from './components/AppShell';
import { MetricCard } from './components/MetricCard';
import { AssetCard } from './components/AssetCard';
import { NewsCard } from './components/NewsCard';
import { AIInsights } from './components/AIInsights';
import { generateMockData, formatCurrency, formatNumber } from '@/lib/utils';
import { 
  TrendingUp, 
  DollarSign, 
  Bell, 
  Brain,
  Newspaper,
  Activity
} from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState(generateMockData());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <AppShell currentPage="dashboard">
        <div className="p-6">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-surface rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-surface rounded-lg"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64 bg-surface rounded-lg"></div>
              <div className="h-64 bg-surface rounded-lg"></div>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell currentPage="dashboard">
      <div className="p-6 pb-20 lg:pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gradient mb-2">
              Welcome to CryptoPulse
            </h1>
            <p className="text-text-secondary">
              Your AI-powered crypto informer for real-time insights and alerts
            </p>
          </div>
          
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center space-x-2 bg-accent text-black px-4 py-2 rounded-lg font-semibold hover:bg-accent/90 transition-colors">
                <Avatar className="w-6 h-6" />
                <Name />
              </div>
            </ConnectWallet>
          </Wallet>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Portfolio Value"
            value={formatCurrency(data.portfolio.totalValue)}
            change={`${data.portfolio.totalChange24h >= 0 ? '+' : ''}${data.portfolio.totalChange24h.toFixed(2)}%`}
            changeType={data.portfolio.totalChange24h >= 0 ? 'positive' : 'negative'}
            icon={DollarSign}
          />
          <MetricCard
            title="Active Alerts"
            value={data.alerts.filter(a => a.isActive).length.toString()}
            icon={Bell}
          />
          <MetricCard
            title="Market Cap"
            value={formatNumber(data.assets.reduce((sum, asset) => sum + asset.marketCap, 0))}
            icon={TrendingUp}
          />
          <MetricCard
            title="AI Insights"
            value={data.insights.length.toString()}
            icon={Brain}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Assets */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text-primary flex items-center">
                <Activity className="w-5 h-5 mr-2 text-accent" />
                Top Assets
              </h2>
              <a href="/portfolio" className="text-accent hover:text-accent/80 text-sm">
                View All
              </a>
            </div>
            <div className="space-y-3">
              {data.assets.map((asset) => (
                <AssetCard key={asset.assetId} asset={asset} />
              ))}
            </div>
          </div>

          {/* Latest News */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text-primary flex items-center">
                <Newspaper className="w-5 h-5 mr-2 text-accent" />
                Latest News
              </h2>
              <a href="/news" className="text-accent hover:text-accent/80 text-sm">
                View All
              </a>
            </div>
            <div className="space-y-4">
              {data.news.map((news) => (
                <NewsCard key={news.newsId} news={news} />
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="mt-8">
          <AIInsights insights={data.insights} />
        </div>
      </div>
    </AppShell>
  );
}
