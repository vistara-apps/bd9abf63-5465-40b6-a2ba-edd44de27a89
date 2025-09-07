'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, Activity } from 'lucide-react';
import { ChartDataPoint } from '@/lib/types';
import { formatCurrency, formatTimeAgo } from '@/lib/utils';

interface TradingChartProps {
  data: ChartDataPoint[];
  asset: string;
  timeframe: '1H' | '4H' | '1D' | '1W' | '1M';
  onTimeframeChange: (timeframe: '1H' | '4H' | '1D' | '1W' | '1M') => void;
}

export function TradingChart({ data, asset, timeframe, onTimeframeChange }: TradingChartProps) {
  const [chartType, setChartType] = useState<'price' | 'liquidity'>('price');

  const currentPrice = data[data.length - 1]?.value || 0;
  const previousPrice = data[data.length - 2]?.value || 0;
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = previousPrice ? (priceChange / previousPrice) * 100 : 0;

  const timeframes = ['1H', '4H', '1D', '1W', '1M'] as const;

  const formatXAxis = (timestamp: number) => {
    const date = new Date(timestamp);
    switch (timeframe) {
      case '1H':
      case '4H':
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      case '1D':
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      case '1W':
      case '1M':
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      default:
        return '';
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-border">
          <p className="text-sm text-text-secondary mb-1">
            {new Date(label).toLocaleString()}
          </p>
          <p className="text-sm font-medium text-text-primary">
            {chartType === 'price' ? 'Price: ' : 'Liquidity: '}
            {chartType === 'price' 
              ? formatCurrency(payload[0].value)
              : formatCurrency(payload[0].value, 0)
            }
          </p>
          {payload[0].payload.volume && (
            <p className="text-xs text-text-secondary">
              Volume: {formatCurrency(payload[0].payload.volume, 0)}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-semibold text-text-primary">
              {asset} {chartType === 'price' ? 'Price' : 'Liquidity'}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setChartType('price')}
                className={`p-2 rounded-lg transition-colors ${
                  chartType === 'price' 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                }`}
              >
                <TrendingUp className="h-4 w-4" />
              </button>
              <button
                onClick={() => setChartType('liquidity')}
                className={`p-2 rounded-lg transition-colors ${
                  chartType === 'liquidity' 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                }`}
              >
                <Activity className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-text-primary">
              {chartType === 'price' 
                ? formatCurrency(currentPrice)
                : formatCurrency(data[data.length - 1]?.liquidity || 0, 0)
              }
            </span>
            {chartType === 'price' && (
              <span className={`flex items-center gap-1 text-sm font-medium ${
                priceChange >= 0 ? 'text-success' : 'text-danger'
              }`}>
                {priceChange >= 0 ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                {formatCurrency(Math.abs(priceChange))} ({Math.abs(priceChangePercent).toFixed(2)}%)
              </span>
            )}
          </div>
        </div>

        {/* Timeframe selector */}
        <div className="flex gap-1 bg-bg rounded-lg p-1">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => onTimeframeChange(tf)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                timeframe === tf
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'price' ? (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(240 80% 50%)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(240 80% 50%)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 30%)" />
              <XAxis 
                dataKey="timestamp" 
                tickFormatter={formatXAxis}
                stroke="hsl(220 10% 75%)"
                fontSize={12}
              />
              <YAxis 
                tickFormatter={(value) => formatCurrency(value, 0)}
                stroke="hsl(220 10% 75%)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="hsl(240 80% 50%)"
                strokeWidth={2}
                fill="url(#priceGradient)"
              />
            </AreaChart>
          ) : (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 30%)" />
              <XAxis 
                dataKey="timestamp" 
                tickFormatter={formatXAxis}
                stroke="hsl(220 10% 75%)"
                fontSize={12}
              />
              <YAxis 
                tickFormatter={(value) => formatCurrency(value, 0)}
                stroke="hsl(220 10% 75%)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="liquidity"
                stroke="hsl(170 60% 45%)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
