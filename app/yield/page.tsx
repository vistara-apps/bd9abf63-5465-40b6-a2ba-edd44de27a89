'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AppShell } from '@/components/AppShell';
import { apiQueries } from '@/lib/api';
import { YieldOpportunity } from '@/lib/types';
import { Search, Filter, TrendingUp, Shield, Droplets, Clock, ExternalLink } from 'lucide-react';

export default function YieldPage() {
  const [filters, setFilters] = useState({
    asset: '',
    category: '',
    minApy: 0,
    maxRisk: 10,
    minLiquidity: 0,
    sortBy: 'apy',
    sortOrder: 'desc'
  });

  const { data: yieldData, isLoading, error } = useQuery(
    apiQueries.yieldOpportunities(filters)
  );

  const opportunities = yieldData?.data || [];

  const getRiskColor = (riskScore: number) => {
    if (riskScore <= 3) return 'text-green-400';
    if (riskScore <= 6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskLabel = (riskScore: number) => {
    if (riskScore <= 3) return 'Low';
    if (riskScore <= 6) return 'Medium';
    return 'High';
  };

  const getCategoryIcon = (category: YieldOpportunity['category']) => {
    switch (category) {
      case 'lending':
        return <TrendingUp className="h-4 w-4" />;
      case 'staking':
        return <Shield className="h-4 w-4" />;
      case 'liquidity_mining':
        return <Droplets className="h-4 w-4" />;
      case 'yield_farming':
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <TrendingUp className="h-4 w-4" />;
    }
  };

  const formatCurrency = (value: number) => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
    if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
    return `$${value.toFixed(2)}`;
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gradient">
              Yield Opportunities
            </h1>
            <p className="text-muted-foreground">
              Discover risk-adjusted yield opportunities across DeFi protocols
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="glass-card p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Asset
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search assets..."
                  value={filters.asset}
                  onChange={(e) => setFilters(prev => ({ ...prev, asset: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              >
                <option value="">All Categories</option>
                <option value="lending">Lending</option>
                <option value="staking">Staking</option>
                <option value="liquidity_mining">Liquidity Mining</option>
                <option value="yield_farming">Yield Farming</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Min APY (%)
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={filters.minApy}
                onChange={(e) => setFilters(prev => ({ ...prev, minApy: parseFloat(e.target.value) || 0 }))}
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Max Risk (1-10)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={filters.maxRisk}
                onChange={(e) => setFilters(prev => ({ ...prev, maxRisk: parseInt(e.target.value) }))}
                className="w-full"
              />
              <div className="text-sm text-muted-foreground mt-1">
                Risk Level: {filters.maxRisk}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-foreground">Sort by:</label>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
                className="px-3 py-1 bg-input border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="apy">APY</option>
                <option value="risk">Risk</option>
                <option value="liquidity">Liquidity</option>
                <option value="tvl">TVL</option>
              </select>
            </div>
            
            <button
              onClick={() => setFilters(prev => ({ 
                ...prev, 
                sortOrder: prev.sortOrder === 'asc' ? 'desc' : 'asc' 
              }))}
              className="btn-outline px-3 py-1 text-sm"
            >
              {filters.sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>

        {/* Opportunities Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="h-4 bg-muted rounded mb-4"></div>
                <div className="h-8 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-muted rounded"></div>
                  <div className="h-3 bg-muted rounded"></div>
                  <div className="h-3 bg-muted rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="glass-card p-8 text-center">
            <p className="text-destructive">Failed to load yield opportunities</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opportunity) => (
              <div key={opportunity.opportunityId} className="glass-card p-6 hover:bg-muted/90 transition-all duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(opportunity.category)}
                    <span className="text-sm text-muted-foreground capitalize">
                      {opportunity.category.replace('_', ' ')}
                    </span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </div>

                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {opportunity.protocol}
                  </h3>
                  <p className="text-muted-foreground">{opportunity.asset}</p>
                </div>

                <div className="mb-4">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {opportunity.apy.toFixed(1)}%
                  </div>
                  <div className="text-sm text-muted-foreground">APY</div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">TVL</span>
                    <span className="text-sm font-medium text-foreground">
                      {formatCurrency(opportunity.tvl)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Risk</span>
                    <span className={`text-sm font-medium ${getRiskColor(opportunity.riskScore)}`}>
                      {getRiskLabel(opportunity.riskScore)} ({opportunity.riskScore}/10)
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Liquidity</span>
                    <div className="flex items-center gap-1">
                      <div className="flex">
                        {[...Array(10)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-1 h-3 mr-0.5 rounded-sm ${
                              i < opportunity.liquidityScore ? 'bg-accent' : 'bg-muted'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-foreground ml-1">
                        {opportunity.liquidityScore}/10
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Min Deposit</span>
                    <span className="text-sm font-medium text-foreground">
                      {formatCurrency(opportunity.minimumDeposit)}
                    </span>
                  </div>

                  {opportunity.lockupPeriod > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Lockup
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {opportunity.lockupPeriod} days
                      </span>
                    </div>
                  )}
                </div>

                <button className="w-full mt-6 btn-primary">
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

        {opportunities.length === 0 && !isLoading && !error && (
          <div className="glass-card p-8 text-center">
            <p className="text-muted-foreground">No yield opportunities found matching your criteria</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
