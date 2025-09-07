'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppShell } from '@/components/AppShell';
import { apiClient, apiQueries } from '@/lib/api';
import { ExecutionRoute, ExecutionHistory } from '@/lib/types';
import { 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Zap, 
  History,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react';

export default function ExecutionPage() {
  const [selectedAsset, setSelectedAsset] = useState('ETH');
  const [amount, setAmount] = useState(1);
  const [showHistory, setShowHistory] = useState(false);
  
  const queryClient = useQueryClient();

  // Fetch optimal route
  const { data: routeData, isLoading: routeLoading } = useQuery(
    apiQueries.optimalRoute(selectedAsset, amount)
  );

  // Fetch execution history
  const { data: historyData, isLoading: historyLoading } = useQuery(
    apiQueries.executionHistory('user-1')
  );

  // Execute order mutation
  const executeOrderMutation = useMutation({
    mutationFn: (order: Parameters<typeof apiClient.executeOrder>[0]) => 
      apiClient.executeOrder(order),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['executionHistory'] });
    },
  });

  const route = routeData?.data;
  const history = historyData?.data || [];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${(value * 100).toFixed(2)}%`;
  };

  const getStatusColor = (status: ExecutionHistory['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'pending':
        return 'text-yellow-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: ExecutionHistory['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Loader2 className="h-4 w-4 animate-spin" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const handleExecuteOrder = (venue: string) => {
    executeOrderMutation.mutate({
      userId: 'user-1',
      asset: selectedAsset,
      venue,
      orderType: 'market',
      amount,
    });
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gradient">
              Optimal Execution
            </h1>
            <p className="text-muted-foreground">
              AI-powered route optimization for minimal slippage and costs
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`btn-outline flex items-center gap-2 ${showHistory ? 'bg-muted' : ''}`}
            >
              <History className="h-4 w-4" />
              History
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Route Configuration */}
          <div className="xl:col-span-2">
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Configure Execution
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Asset
                  </label>
                  <select
                    value={selectedAsset}
                    onChange={(e) => setSelectedAsset(e.target.value)}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  >
                    <option value="ETH">Ethereum (ETH)</option>
                    <option value="USDC">USD Coin (USDC)</option>
                    <option value="WBTC">Wrapped Bitcoin (WBTC)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Amount
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>
              </div>

              {/* Optimal Route Display */}
              {routeLoading ? (
                <div className="space-y-4">
                  <div className="h-4 bg-muted rounded animate-pulse"></div>
                  <div className="h-20 bg-muted rounded animate-pulse"></div>
                  <div className="h-16 bg-muted rounded animate-pulse"></div>
                </div>
              ) : route ? (
                <div className="space-y-6">
                  {/* Route Summary */}
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">
                          {formatPercentage(route.estimatedSlippage)}
                        </div>
                        <div className="text-sm text-muted-foreground">Est. Slippage</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground">
                          {formatCurrency(route.estimatedCost)}
                        </div>
                        <div className="text-sm text-muted-foreground">Est. Cost</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground">
                          {route.estimatedTime}s
                        </div>
                        <div className="text-sm text-muted-foreground">Est. Time</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">
                          {(route.confidence * 100).toFixed(0)}%
                        </div>
                        <div className="text-sm text-muted-foreground">Confidence</div>
                      </div>
                    </div>
                  </div>

                  {/* Route Breakdown */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Execution Route
                    </h3>
                    <div className="space-y-3">
                      {route.venues.map((venue, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                              {index + 1}
                            </div>
                            <div>
                              <div className="font-medium text-foreground">{venue.venue}</div>
                              <div className="text-sm text-muted-foreground">
                                {formatPercentage(venue.percentage)} of order
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-sm font-medium text-foreground">
                              {formatCurrency(venue.estimatedPrice)}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {formatPercentage(venue.estimatedSlippage)} slippage
                            </div>
                          </div>

                          <button
                            onClick={() => handleExecuteOrder(venue.venue)}
                            disabled={executeOrderMutation.isPending}
                            className="btn-primary ml-4 flex items-center gap-2"
                          >
                            {executeOrderMutation.isPending ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Zap className="h-4 w-4" />
                            )}
                            Execute
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Execute All Button */}
                  <button
                    onClick={() => handleExecuteOrder('optimal-route')}
                    disabled={executeOrderMutation.isPending}
                    className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2"
                  >
                    {executeOrderMutation.isPending ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <ArrowRight className="h-5 w-5" />
                    )}
                    Execute Optimal Route
                  </button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Enter amount to see optimal route</p>
                </div>
              )}
            </div>
          </div>

          {/* Execution History */}
          <div className={`${showHistory ? 'block' : 'hidden xl:block'}`}>
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Execution History
              </h2>

              {historyLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="p-4 bg-muted/30 rounded-lg animate-pulse">
                      <div className="h-4 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded"></div>
                    </div>
                  ))}
                </div>
              ) : history.length > 0 ? (
                <div className="space-y-4">
                  {history.slice(0, 10).map((execution) => (
                    <div key={execution.executionId} className="p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(execution.status)}
                          <span className={`text-sm font-medium ${getStatusColor(execution.status)}`}>
                            {execution.status.charAt(0).toUpperCase() + execution.status.slice(1)}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(execution.timestamp).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Asset:</span>
                          <span className="text-sm font-medium text-foreground">
                            {execution.amount} {execution.asset}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Venue:</span>
                          <span className="text-sm font-medium text-foreground">
                            {execution.venue}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Slippage:</span>
                          <span className="text-sm font-medium text-foreground">
                            {formatPercentage(execution.slippage)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Cost:</span>
                          <span className="text-sm font-medium text-foreground">
                            {formatCurrency(execution.cost)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No execution history yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
