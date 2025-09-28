'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { NewsCard } from '../components/NewsCard';
import { generateMockData } from '@/lib/utils';
import { Search, Filter } from 'lucide-react';

export default function NewsPage() {
  const [data] = useState(generateMockData());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'regulation', 'technology', 'market', 'defi'];

  const filteredNews = data.news.filter(news => {
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           news.category.toLowerCase() === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <AppShell currentPage="news">
      <div className="p-6 pb-20 lg:pb-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Crypto News</h1>
          <p className="text-text-secondary">
            AI-powered news summaries with sentiment analysis
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10 w-full"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-text-secondary" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* News List */}
        <div className="space-y-4">
          {filteredNews.map((news) => (
            <NewsCard key={news.newsId} news={news} />
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary">No news articles found</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
