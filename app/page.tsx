'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { AppShell } from '@/components/AppShell';
import { MetricCard } from '@/components/MetricCard';
import { LiquidityHeatmap } from '@/components/LiquidityHeatmap';
import { AlertPanel } from '@/components/AlertPanel';
import { TradingChart } from '@/components/TradingChart';
import { generateMockData } from '@/lib/utils';
import { DashboardMetric, ChartDataPoint } from '@/lib/types';
import { Search, Plus, Filter, RefreshCw } from 'lucide-react';

export default function Dashboard() {
  const { setFrameReady } = useMiniKit();
  const [selectedAsset, setSelectedAsset] = useState('ETH');
  const [timeframe, setTimeframe] = useState<'1H' | '4H' | '1D' | '1W' | '1M'>('1D');
  const [isLoading, setIsLoading] = useState(false);
  
  // Mock data
  const mockData = generateMockData();
  const currentAsset = mockData.assets.find(asset => asset.symbol === selectedAsset);

  // Generate mock chart data
  const generateChartData = (): ChartDataPoint[] => {
    const now = Date.now();
    const points = 50;
    const interval = timeframe === '1H' ? 60000 : 
                    timeframe === '4H' ? 240000 :
                    timeframe === '1D' ? 1800000 :
                    timeframe === '1W' ? 10800000 : 43200000;

    return Array.from({ length: points }, (_, i) => {
      const timestamp = now - (points - i) * interval;
      const basePrice = currentAsset?.price || 2456.78;
      const volatility = 0.02;
      const trend = Math.sin(i / 10) * 0.01;
      const noise = (Math.random() - 0.5) * volatility;
      
      return {
        timestamp,
        value: basePrice * (1 + trend + noise),
        volume: Math.random() * 1000000000 + 500000000,
        liquidity: Math.random() * 500000000 + 1000000000
      };
    });
  };

  const [chartData, setChartData] = useState<ChartDataPoint[]>(generateChartData());

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  useEffect(() => {
    setChartData(generateChartData());
  }, [selectedAsset, timeframe]);

  const dashboardMetrics: DashboardMetric[] = [
    {
      label: 'Portfolio Value',
      value: 125847.32,
      change: 8.45,
      trend: 'up',
      format: 'currency'
    },
    {
      label: 'Total Liquidity Tracked',
      value: 8200000000,
      change: 12.3,
      trend: 'up',
      format: 'currency'
    },
    {
      label: 'Active Alerts',
      value: mockData.alerts.filter(a => a.isActive).length,
      trend: 'neutral'
    },
    {
      label: 'Avg Execution Efficiency',
      value: 94.2,
      change: 2.1,
      trend: 'up',
      format: 'percentage'
    }
  ];

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setChartData(generateChartData());
    setIsLoading(false);
  };

  const handleAlertDismiss = (alertId: string) => {
    console.log('Dismissing alert:', alertId);
    // In a real app, this would update the backend
  };

  const handleAlertToggle = (alertId: string) => {
    console.log('Toggling alert:', alertId);
    // In a real app, this would update the backend
  };

  return (
    <AppShell>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gradient">
              Liquidity Compass
            </h1>
            <p className="text-sm sm:text-base text-text-secondary">
              Navigate crypto markets with real-time liquidity insights
            </p>
          </div>

          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 xs:gap-3">
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="btn-outline flex items-center justify-center gap-2 touch-manipulation"
              aria-label={isLoading ? 'Refreshing data...' : 'Refresh data'}
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="xs:inline">Refresh</span>
            </button>
            <button 
              className="btn-primary flex items-center justify-center gap-2 touch-manipulation"
              aria-label="Add new asset to watchlist"
            >
              <Plus className="h-4 w-4" />
              <span className="xs:inline">Add Asset</span>
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {dashboardMetrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} />
          ))}
        </div>

        {/* Asset Selector */}
        <div className="glass-card p-3 sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary pointer-events-none" />
              <select
                value={selectedAsset}
                onChange={(e) => setSelectedAsset(e.target.value)}
                className="input-field pl-10 pr-4 py-3 w-full appearance-none bg-input"
                aria-label="Select asset to analyze"
              >
                {mockData.assets.map((asset) => (
                  <option key={asset.symbol} value={asset.symbol}>
                    {asset.name} ({asset.symbol})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                className="btn-outline flex items-center gap-2 touch-manipulation"
                aria-label="Open filter options"
              >
                <Filter className="h-4 w-4" />
                <span className="hidden xs:inline">Filter</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
          {/* Chart - Takes 2 columns on xl screens */}
          <div className="xl:col-span-2 order-1">
            {currentAsset && (
              <TradingChart
                data={chartData}
                asset={currentAsset.symbol}
                timeframe={timeframe}
                onTimeframeChange={setTimeframe}
              />
            )}
          </div>

          {/* Alerts Panel */}
          <div className="order-2 xl:order-2">
            <AlertPanel
              alerts={mockData.alerts}
              onDismiss={handleAlertDismiss}
              onToggle={handleAlertToggle}
            />
          </div>
        </div>

        {/* Liquidity Heatmap */}
        {currentAsset && (
          <div className="order-3">
            <LiquidityHeatmap
              venues={currentAsset.liquidity.venues}
              asset={currentAsset.symbol}
            />
          </div>
        )}

        {/* Quick Actions */}
        <div className="glass-card p-4 sm:p-6 order-4">
          <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-3 sm:mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <button 
              className="btn-outline text-left p-3 sm:p-4 touch-manipulation group hover:scale-[1.02] transition-transform"
              aria-label="Optimize trading route"
            >
              <div className="font-medium text-text-primary mb-1 group-hover:text-primary transition-colors">
                Optimize Route
              </div>
              <div className="text-xs sm:text-sm text-text-secondary">
                Find best execution path
              </div>
            </button>
            
            <button 
              className="btn-outline text-left p-3 sm:p-4 touch-manipulation group hover:scale-[1.02] transition-transform"
              aria-label="Create price or liquidity alert"
            >
              <div className="font-medium text-text-primary mb-1 group-hover:text-primary transition-colors">
                Set Alert
              </div>
              <div className="text-xs sm:text-sm text-text-secondary">
                Create price/liquidity alert
              </div>
            </button>
            
            <button 
              className="btn-outline text-left p-3 sm:p-4 touch-manipulation group hover:scale-[1.02] transition-transform"
              aria-label="Find yield opportunities"
            >
              <div className="font-medium text-text-primary mb-1 group-hover:text-primary transition-colors">
                Find Yield
              </div>
              <div className="text-xs sm:text-sm text-text-secondary">
                Discover opportunities
              </div>
            </button>
            
            <button 
              className="btn-outline text-left p-3 sm:p-4 touch-manipulation group hover:scale-[1.02] transition-transform"
              aria-label="Analyze risk factors"
            >
              <div className="font-medium text-text-primary mb-1 group-hover:text-primary transition-colors">
                Analyze Risk
              </div>
              <div className="text-xs sm:text-sm text-text-secondary">
                Risk assessment tools
              </div>
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
