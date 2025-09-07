'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatCurrency, formatPercentage, formatNumber } from '@/lib/utils';
import { DashboardMetric } from '@/lib/types';

interface MetricCardProps {
  metric: DashboardMetric;
  className?: string;
  isLoading?: boolean;
}

export function MetricCard({ metric, className = '', isLoading = false }: MetricCardProps) {
  const { label, value, change, trend, format = 'number' } = metric;

  const formatValue = (val: string | number) => {
    if (typeof val === 'string') return val;
    
    switch (format) {
      case 'currency':
        return formatCurrency(val);
      case 'percentage':
        return formatPercentage(val);
      default:
        return formatNumber(val);
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-success" aria-hidden="true" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-danger" aria-hidden="true" />;
      default:
        return <Minus className="h-4 w-4 text-text-secondary" aria-hidden="true" />;
    }
  };

  const getTrendColor = () => {
    if (change === undefined) return 'text-text-secondary';
    return change >= 0 ? 'text-success' : 'text-danger';
  };

  const getTrendLabel = () => {
    if (change === undefined) return '';
    const direction = change >= 0 ? 'increased' : 'decreased';
    return `${direction} by ${formatPercentage(Math.abs(change))}`;
  };

  if (isLoading) {
    return (
      <div className={`metric-card ${className}`} aria-label="Loading metric data">
        <div className="flex items-center justify-between mb-2">
          <div className="skeleton h-4 w-20"></div>
          <div className="skeleton h-4 w-4 rounded"></div>
        </div>
        
        <div className="flex items-baseline gap-2">
          <div className="skeleton h-8 w-24"></div>
          <div className="skeleton h-4 w-12"></div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`metric-card group hover:scale-[1.02] transition-all duration-200 ${className}`}
      role="region"
      aria-label={`${label} metric`}
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-text-secondary font-medium">{label}</p>
        {trend && (
          <div 
            className="transition-transform group-hover:scale-110"
            aria-label={getTrendLabel()}
          >
            {getTrendIcon()}
          </div>
        )}
      </div>
      
      <div className="flex items-baseline gap-2">
        <p 
          className="text-xl sm:text-2xl font-bold text-text-primary transition-colors group-hover:text-primary"
          aria-label={`Current value: ${formatValue(value)}`}
        >
          {formatValue(value)}
        </p>
        
        {change !== undefined && (
          <p 
            className={`text-sm font-medium transition-all duration-200 ${getTrendColor()}`}
            aria-label={getTrendLabel()}
          >
            {change >= 0 ? '+' : ''}{formatPercentage(change)}
          </p>
        )}
      </div>

      {/* Subtle animation indicator */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
}
