'use client';

import { Asset } from '@/lib/types';
import { formatCurrency, formatPercentage, cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface AssetCardProps {
  asset: Asset;
  onClick?: () => void;
}

export function AssetCard({ asset, onClick }: AssetCardProps) {
  const isPositive = asset.priceChange24h >= 0;

  return (
    <div
      className="glass-card p-4 hover:bg-surface/90 transition-all duration-200 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
            <span className="text-accent font-bold text-sm">
              {asset.symbol.slice(0, 2)}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{asset.symbol}</h3>
            <p className="text-sm text-text-secondary">{asset.name}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="font-semibold text-text-primary">
            {formatCurrency(asset.currentPrice)}
          </p>
          <div className={cn(
            'flex items-center text-sm',
            isPositive ? 'price-positive' : 'price-negative'
          )}>
            {isPositive ? (
              <TrendingUp className="w-4 h-4 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 mr-1" />
            )}
            {formatPercentage(asset.priceChange24h)}
          </div>
        </div>
      </div>
    </div>
  );
}
