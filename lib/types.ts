export interface User {
  userId: string;
  walletAddress?: string;
  preferences: UserPreferences;
  subscriptionStatus: 'free' | 'pro';
  createdAt: Date;
}

export interface UserPreferences {
  favoriteAssets: string[];
  alertTypes: AlertType[];
  newsCategories: string[];
  theme: 'light' | 'dark';
}

export interface Asset {
  assetId: string;
  symbol: string;
  name: string;
  iconUrl: string;
  currentPrice: number;
  priceChange24h: number;
  marketCap: number;
  volume24h: number;
}

export interface Portfolio {
  portfolioId: string;
  userId: string;
  name: string;
  exchangeName?: string;
  apiKeyHash?: string;
  totalValue: number;
  totalChange24h: number;
  createdAt: Date;
}

export interface Holding {
  holdingId: string;
  portfolioId: string;
  assetId: string;
  symbol: string;
  name: string;
  quantity: number;
  averageBuyPrice: number;
  currentPrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercentage: number;
  addedAt: Date;
}

export type AlertType = 'price' | 'volume' | 'event';
export type AlertCondition = 'above' | 'below' | 'change';

export interface Alert {
  alertId: string;
  userId: string;
  assetId: string;
  symbol: string;
  type: AlertType;
  condition: AlertCondition;
  value: number;
  isActive: boolean;
  createdAt: Date;
}

export interface NewsItem {
  newsId: string;
  title: string;
  url: string;
  source: string;
  publishedAt: Date;
  sentimentScore: number;
  summary: string;
  category: string;
  relevantAssets: string[];
}

export type EventType = 'IDO' | 'Listing' | 'Fork' | 'Update' | 'Conference';

export interface Event {
  eventId: string;
  name: string;
  type: EventType;
  date: Date;
  description: string;
  relevantAssets: string[];
  importance: 'low' | 'medium' | 'high';
}

export interface MarketInsight {
  id: string;
  title: string;
  summary: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  confidence: number;
  relevantAssets: string[];
  generatedAt: Date;
}

export interface PriceData {
  timestamp: Date;
  price: number;
  volume: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
    fill: boolean;
  }[];
}
