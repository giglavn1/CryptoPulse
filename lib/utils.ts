export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(value);
}

export function formatNumber(value: number): string {
  if (value >= 1e9) {
    return `${(value / 1e9).toFixed(2)}B`;
  }
  if (value >= 1e6) {
    return `${(value / 1e6).toFixed(2)}M`;
  }
  if (value >= 1e3) {
    return `${(value / 1e3).toFixed(2)}K`;
  }
  return value.toFixed(2);
}

export function formatPercentage(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}

export function getSentimentColor(score: number): string {
  if (score > 0.1) return 'text-success';
  if (score < -0.1) return 'text-danger';
  return 'text-warning';
}

export function getSentimentLabel(score: number): string {
  if (score > 0.3) return 'Very Bullish';
  if (score > 0.1) return 'Bullish';
  if (score > -0.1) return 'Neutral';
  if (score > -0.3) return 'Bearish';
  return 'Very Bearish';
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function generateMockData() {
  return {
    assets: [
      {
        assetId: 'bitcoin',
        symbol: 'BTC',
        name: 'Bitcoin',
        iconUrl: '/icons/btc.svg',
        currentPrice: 43250.75,
        priceChange24h: 2.34,
        marketCap: 847000000000,
        volume24h: 28500000000,
      },
      {
        assetId: 'ethereum',
        symbol: 'ETH',
        name: 'Ethereum',
        iconUrl: '/icons/eth.svg',
        currentPrice: 2650.40,
        priceChange24h: -1.23,
        marketCap: 318000000000,
        volume24h: 15200000000,
      },
      {
        assetId: 'base',
        symbol: 'BASE',
        name: 'Base',
        iconUrl: '/icons/base.svg',
        currentPrice: 1.85,
        priceChange24h: 5.67,
        marketCap: 1850000000,
        volume24h: 125000000,
      },
    ],
    portfolio: {
      portfolioId: 'main',
      userId: 'user1',
      name: 'Main Portfolio',
      totalValue: 15750.25,
      totalChange24h: 3.45,
      createdAt: new Date(),
    },
    holdings: [
      {
        holdingId: '1',
        portfolioId: 'main',
        assetId: 'bitcoin',
        symbol: 'BTC',
        name: 'Bitcoin',
        quantity: 0.25,
        averageBuyPrice: 41000,
        currentPrice: 43250.75,
        totalValue: 10812.69,
        profitLoss: 562.69,
        profitLossPercentage: 5.49,
        addedAt: new Date('2024-01-15'),
      },
      {
        holdingId: '2',
        portfolioId: 'main',
        assetId: 'ethereum',
        symbol: 'ETH',
        name: 'Ethereum',
        quantity: 1.8,
        averageBuyPrice: 2700,
        currentPrice: 2650.40,
        totalValue: 4770.72,
        profitLoss: -89.28,
        profitLossPercentage: -1.84,
        addedAt: new Date('2024-01-20'),
      },
    ],
    news: [
      {
        newsId: '1',
        title: 'Bitcoin ETF Approval Drives Market Optimism',
        url: 'https://example.com/news/1',
        source: 'CryptoNews',
        publishedAt: new Date('2024-01-25T10:30:00Z'),
        sentimentScore: 0.75,
        summary: 'Major institutional adoption signals positive market sentiment as Bitcoin ETF receives regulatory approval.',
        category: 'Regulation',
        relevantAssets: ['bitcoin'],
      },
      {
        newsId: '2',
        title: 'Ethereum Network Upgrade Shows Promise',
        url: 'https://example.com/news/2',
        source: 'BlockchainDaily',
        publishedAt: new Date('2024-01-25T08:15:00Z'),
        sentimentScore: 0.45,
        summary: 'Latest network improvements demonstrate enhanced scalability and reduced transaction costs.',
        category: 'Technology',
        relevantAssets: ['ethereum'],
      },
    ],
    alerts: [
      {
        alertId: '1',
        userId: 'user1',
        assetId: 'bitcoin',
        symbol: 'BTC',
        type: 'price' as const,
        condition: 'above' as const,
        value: 45000,
        isActive: true,
        createdAt: new Date('2024-01-20'),
      },
      {
        alertId: '2',
        userId: 'user1',
        assetId: 'ethereum',
        symbol: 'ETH',
        type: 'price' as const,
        condition: 'below' as const,
        value: 2500,
        isActive: true,
        createdAt: new Date('2024-01-22'),
      },
    ],
    insights: [
      {
        id: '1',
        title: 'Market Recovery Signals',
        summary: 'Technical indicators suggest a potential bullish reversal in the crypto market, with increased institutional interest and positive regulatory developments.',
        sentiment: 'bullish' as const,
        confidence: 0.78,
        relevantAssets: ['bitcoin', 'ethereum'],
        generatedAt: new Date(),
      },
      {
        id: '2',
        title: 'DeFi Sector Analysis',
        summary: 'Decentralized finance protocols showing resilience despite market volatility, with total value locked maintaining steady growth.',
        sentiment: 'neutral' as const,
        confidence: 0.65,
        relevantAssets: ['ethereum'],
        generatedAt: new Date(),
      },
    ],
  };
}
