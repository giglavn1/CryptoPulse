'use client';

import { Portfolio, Holding } from '@/lib/types';
import { formatCurrency, formatPercentage, cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, PieChart } from 'lucide-react';

interface PortfolioOverviewProps {
  portfolio: Portfolio;
  holdings: Holding[];
}

export function PortfolioOverview({ portfolio, holdings }: PortfolioOverviewProps) {
  const isPositive = portfolio.totalChange24h >= 0;
  const totalProfitLoss = holdings.reduce((sum, holding) => sum + holding.profitLoss, 0);
  const totalProfitLossPercentage = holdings.reduce((sum, holding) => sum + holding.profitLossPercentage, 0) / holdings.length;

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">Portfolio Overview</h2>
          <PieChart className="w-6 h-6 text-accent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-text-secondary mb-1">Total Value</p>
            <p className="text-3xl font-bold text-text-primary">
              {formatCurrency(portfolio.totalValue)}
            </p>
          </div>

          <div>
            <p className="text-sm text-text-secondary mb-1">24h Change</p>
            <div className={cn(
              'flex items-center text-xl font-semibold',
              isPositive ? 'price-positive' : 'price-negative'
            )}>
              {isPositive ? (
                <TrendingUp className="w-5 h-5 mr-2" />
              ) : (
                <TrendingDown className="w-5 h-5 mr-2" />
              )}
              {formatPercentage(portfolio.totalChange24h)}
            </div>
          </div>

          <div>
            <p className="text-sm text-text-secondary mb-1">Total P&L</p>
            <div className={cn(
              'text-xl font-semibold',
              totalProfitLoss >= 0 ? 'price-positive' : 'price-negative'
            )}>
              {formatCurrency(totalProfitLoss)}
              <span className="text-sm ml-2">
                ({formatPercentage(totalProfitLossPercentage)})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings List */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Holdings</h3>
        <div className="space-y-3">
          {holdings.map((holding) => (
            <div
              key={holding.holdingId}
              className="flex items-center justify-between p-4 bg-primary/50 rounded-lg hover:bg-primary/70 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-accent font-bold text-sm">
                    {holding.symbol.slice(0, 2)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary">{holding.symbol}</h4>
                  <p className="text-sm text-text-secondary">
                    {holding.quantity} {holding.symbol}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold text-text-primary">
                  {formatCurrency(holding.totalValue)}
                </p>
                <div className={cn(
                  'text-sm',
                  holding.profitLoss >= 0 ? 'price-positive' : 'price-negative'
                )}>
                  {formatCurrency(holding.profitLoss)} ({formatPercentage(holding.profitLossPercentage)})
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
