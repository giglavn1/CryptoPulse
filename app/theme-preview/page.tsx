'use client';

import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';
import { MetricCard } from '../components/MetricCard';
import { AssetCard } from '../components/AssetCard';
import { NewsCard } from '../components/NewsCard';
import { generateMockData } from '@/lib/utils';
import { Palette, TrendingUp, DollarSign, Bell } from 'lucide-react';

const themes = [
  { id: 'default', name: 'Professional Finance', description: 'Dark navy with gold accents' },
  { id: 'celo', name: 'Celo', description: 'Black background with yellow accents' },
  { id: 'solana', name: 'Solana', description: 'Purple theme with magenta accents' },
  { id: 'base', name: 'Base', description: 'Blue theme with Base branding' },
  { id: 'coinbase', name: 'Coinbase', description: 'Navy theme with Coinbase blue' },
] as const;

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();
  const data = generateMockData();

  return (
    <AppShell>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center">
            <Palette className="w-8 h-8 mr-3 text-accent" />
            Theme Preview
          </h1>
          <p className="text-text-secondary">
            Choose your preferred theme for CryptoPulse
          </p>
        </div>

        {/* Theme Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {themes.map((themeOption) => (
            <button
              key={themeOption.id}
              onClick={() => setTheme(themeOption.id)}
              className={`glass-card p-4 text-left hover:bg-surface/90 transition-all duration-200 ${
                theme === themeOption.id ? 'ring-2 ring-accent' : ''
              }`}
            >
              <h3 className="font-semibold text-text-primary mb-1">
                {themeOption.name}
              </h3>
              <p className="text-sm text-text-secondary">
                {themeOption.description}
              </p>
            </button>
          ))}
        </div>

        {/* Preview Components */}
        <div className="space-y-8">
          {/* Metrics Preview */}
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Metric Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Portfolio Value"
                value="$15,750.25"
                change="+3.45%"
                changeType="positive"
                icon={DollarSign}
              />
              <MetricCard
                title="Active Alerts"
                value="5"
                icon={Bell}
              />
              <MetricCard
                title="Market Trend"
                value="Bullish"
                change="+12.3%"
                changeType="positive"
                icon={TrendingUp}
              />
            </div>
          </div>

          {/* Asset Card Preview */}
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Asset Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.assets.slice(0, 2).map((asset) => (
                <AssetCard key={asset.assetId} asset={asset} />
              ))}
            </div>
          </div>

          {/* News Card Preview */}
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">News Cards</h2>
            <div className="space-y-4">
              {data.news.slice(0, 1).map((news) => (
                <NewsCard key={news.newsId} news={news} />
              ))}
            </div>
          </div>

          {/* Button Styles Preview */}
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Button Styles</h2>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary">Primary Button</button>
              <button className="btn-secondary">Secondary Button</button>
              <button className="btn-outline">Outline Button</button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
