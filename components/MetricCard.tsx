'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatCurrency, formatPercentage, formatNumber } from '@/lib/utils';
import { DashboardMetric } from '@/lib/types';

interface MetricCardProps {
  metric: DashboardMetric;
  className?: string;
}

export function MetricCard({ metric, className = '' }: MetricCardProps) {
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
        return <TrendingUp className="h-4 w-4 text-success" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-danger" />;
      default:
        return <Minus className="h-4 w-4 text-text-secondary" />;
    }
  };

  const getTrendColor = () => {
    if (change === undefined) return 'text-text-secondary';
    return change >= 0 ? 'text-success' : 'text-danger';
  };

  return (
    <div className={`metric-card ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-text-secondary">{label}</p>
        {trend && getTrendIcon()}
      </div>
      
      <div className="flex items-baseline gap-2">
        <p className="text-2xl font-bold text-text-primary">
          {formatValue(value)}
        </p>
        
        {change !== undefined && (
          <p className={`text-sm font-medium ${getTrendColor()}`}>
            {formatPercentage(change)}
          </p>
        )}
      </div>
    </div>
  );
}
