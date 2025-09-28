'use client';

import { useState } from 'react';
import { 
  Home, 
  TrendingUp, 
  Bell, 
  Newspaper, 
  Calendar, 
  Brain,
  Settings2,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  currentPage?: string;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home, id: 'dashboard' },
  { name: 'Portfolio', href: '/portfolio', icon: TrendingUp, id: 'portfolio' },
  { name: 'Alerts', href: '/alerts', icon: Bell, id: 'alerts' },
  { name: 'News', href: '/news', icon: Newspaper, id: 'news' },
  { name: 'Events', href: '/events', icon: Calendar, id: 'events' },
  { name: 'AI Insights', href: '/insights', icon: Brain, id: 'insights' },
];

export function AppShell({ children, currentPage = 'dashboard' }: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile Header */}
      <div className="lg:hidden bg-surface border-b border-gray-700">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-gradient">CryptoPulse</h1>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-primary transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-surface border-b border-gray-700">
          <nav className="px-4 py-2 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={cn(
                  'nav-item',
                  currentPage === item.id && 'active'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </a>
            ))}
          </nav>
        </div>
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
          <div className="flex flex-col flex-grow bg-surface border-r border-gray-700">
            {/* Logo */}
            <div className="flex items-center px-6 py-4 border-b border-gray-700">
              <h1 className="text-2xl font-bold text-gradient">CryptoPulse</h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'nav-item',
                    currentPage === item.id && 'active'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </a>
              ))}
            </nav>

            {/* Settings */}
            <div className="px-4 py-4 border-t border-gray-700">
              <a href="/settings" className="nav-item">
                <Settings2 className="w-5 h-5" />
                <span>Settings</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 lg:pl-64">
          <main className="min-h-screen">
            {children}
          </main>
        </div>
      </div>

      {/* Bottom Navigation for Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-700">
        <nav className="flex justify-around py-2">
          {navigation.slice(0, 5).map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={cn(
                'flex flex-col items-center py-2 px-3 rounded-lg transition-colors',
                currentPage === item.id 
                  ? 'text-accent' 
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs mt-1">{item.name}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
