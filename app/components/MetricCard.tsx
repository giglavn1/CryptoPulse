'use client';

import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: LucideIcon;
  className?: string;
  onClick?: () => void;
}

export function MetricCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  className,
  onClick,
}: MetricCardProps) {
  const changeColorClass = {
    positive: 'price-positive',
    negative: 'price-negative',
    neutral: 'text-text-secondary',
  }[changeType];

  return (
    <div
      className={cn(
        'metric-card cursor-pointer',
        onClick && 'hover:scale-105 transform transition-transform',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-text-secondary mb-1">{title}</p>
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          {change && (
            <p className={cn('text-sm mt-1', changeColorClass)}>
              {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className="ml-4">
            <Icon className="w-8 h-8 text-accent" />
          </div>
        )}
      </div>
    </div>
  );
}
