'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { PortfolioOverview } from '../components/PortfolioOverview';
import { generateMockData } from '@/lib/utils';
import { Plus, Search } from 'lucide-react';

export default function PortfolioPage() {
  const [data] = useState(generateMockData());
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <AppShell currentPage="portfolio">
      <div className="p-6 pb-20 lg:pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Portfolio</h1>
            <p className="text-text-secondary">
              Track your crypto holdings and performance
            </p>
          </div>
          
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Add Holding</span>
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10 w-full max-w-md"
            />
          </div>
        </div>

        {/* Portfolio Overview */}
        <PortfolioOverview 
          portfolio={data.portfolio} 
          holdings={data.holdings} 
        />
      </div>
    </AppShell>
  );
}
