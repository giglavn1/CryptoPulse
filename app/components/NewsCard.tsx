'use client';

import { NewsItem } from '@/lib/types';
import { formatRelativeTime, getSentimentColor, getSentimentLabel } from '@/lib/utils';
import { ExternalLink, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface NewsCardProps {
  news: NewsItem;
}

export function NewsCard({ news }: NewsCardProps) {
  const sentimentIcon = () => {
    if (news.sentimentScore > 0.1) return <TrendingUp className="w-4 h-4" />;
    if (news.sentimentScore < -0.1) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  return (
    <div className="glass-card p-4 hover:bg-surface/90 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
            {news.title}
          </h3>
          <p className="text-sm text-text-secondary mb-3 line-clamp-3">
            {news.summary}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-xs text-text-secondary">
            {news.source}
          </span>
          <span className="text-xs text-text-secondary">
            {formatRelativeTime(news.publishedAt)}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full border ${
            news.sentimentScore > 0.1 ? 'sentiment-positive' :
            news.sentimentScore < -0.1 ? 'sentiment-negative' : 'sentiment-neutral'
          }`}>
            {sentimentIcon()}
            <span>{getSentimentLabel(news.sentimentScore)}</span>
          </div>
          
          <a
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 hover:bg-primary rounded transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-text-secondary" />
          </a>
        </div>
      </div>

      {news.relevantAssets.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-700">
          <div className="flex flex-wrap gap-1">
            {news.relevantAssets.map((asset) => (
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
  );
}
