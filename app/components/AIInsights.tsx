'use client';

import { MarketInsight } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils';
import { Brain, TrendingUp, TrendingDown, Minus, Zap } from 'lucide-react';

interface AIInsightsProps {
  insights: MarketInsight[];
}

export function AIInsights({ insights }: AIInsightsProps) {
  const getSentimentIcon = (sentiment: MarketInsight['sentiment']) => {
    switch (sentiment) {
      case 'bullish':
        return <TrendingUp className="w-5 h-5" />;
      case 'bearish':
        return <TrendingDown className="w-5 h-5" />;
      default:
        return <Minus className="w-5 h-5" />;
    }
  };

  const getSentimentColor = (sentiment: MarketInsight['sentiment']) => {
    switch (sentiment) {
      case 'bullish':
        return 'sentiment-positive';
      case 'bearish':
        return 'sentiment-negative';
      default:
        return 'sentiment-neutral';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <Brain className="w-6 h-6 text-accent" />
        <h2 className="text-xl font-semibold text-text-primary">AI Market Insights</h2>
        <Zap className="w-5 h-5 text-accent animate-pulse" />
      </div>

      {insights.map((insight) => (
        <div
          key={insight.id}
          className="glass-card p-6 hover:bg-surface/90 transition-all duration-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {insight.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {insight.summary}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border text-sm ${getSentimentColor(insight.sentiment)}`}>
                {getSentimentIcon(insight.sentiment)}
                <span className="capitalize">{insight.sentiment}</span>
              </div>

              <div className="flex items-center space-x-1 text-sm text-text-secondary">
                <span>Confidence:</span>
                <span className="text-accent font-semibold">
                  {Math.round(insight.confidence * 100)}%
                </span>
              </div>
            </div>

            <span className="text-xs text-text-secondary">
              {formatRelativeTime(insight.generatedAt)}
            </span>
          </div>

          {insight.relevantAssets.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="flex flex-wrap gap-2">
                {insight.relevantAssets.map((asset) => (
                  <span
                    key={asset}
                    className="text-xs bg-accent/20 text-accent px-2 py-1 rounded"
                  >
                    {asset.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
