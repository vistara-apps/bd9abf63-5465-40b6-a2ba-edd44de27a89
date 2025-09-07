'use client';

import { useState } from 'react';
import { MoreHorizontal, ExternalLink } from 'lucide-react';
import { LiquidityVenue } from '@/lib/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

interface LiquidityHeatmapProps {
  venues: LiquidityVenue[];
  asset: string;
}

export function LiquidityHeatmap({ venues, asset }: LiquidityHeatmapProps) {
  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);

  const maxLiquidity = Math.max(...venues.map(v => v.liquidity));

  const getIntensity = (liquidity: number) => {
    return (liquidity / maxLiquidity) * 100;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'bg-success';
    if (confidence >= 0.8) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-text-primary">
            Liquidity Heatmap - {asset}
          </h3>
          <p className="text-text-secondary">
            Real-time liquidity distribution across venues
          </p>
        </div>
        <button className="p-2 rounded-lg hover:bg-surface/50 transition-colors">
          <MoreHorizontal className="h-5 w-5 text-text-secondary" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {venues.map((venue) => (
          <div
            key={venue.name}
            className={`relative p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
              selectedVenue === venue.name
                ? 'border-primary bg-primary/10'
                : 'border-border hover:border-border/60 hover:bg-surface/50'
            }`}
            onClick={() => setSelectedVenue(
              selectedVenue === venue.name ? null : venue.name
            )}
          >
            {/* Liquidity intensity background */}
            <div
              className="absolute inset-0 rounded-lg opacity-10"
              style={{
                background: `linear-gradient(135deg, hsl(170 60% 45% / ${getIntensity(venue.liquidity) / 100}), hsl(240 80% 50% / ${getIntensity(venue.liquidity) / 100}))`
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-text-primary">{venue.name}</h4>
                  <div className={`h-2 w-2 rounded-full ${getConfidenceColor(venue.confidence)}`} />
                </div>
                <ExternalLink className="h-4 w-4 text-text-secondary" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Liquidity</span>
                  <span className="text-sm font-medium text-text-primary">
                    {formatCurrency(venue.liquidity, 0)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">24h Volume</span>
                  <span className="text-sm font-medium text-text-primary">
                    {formatCurrency(venue.volume24h, 0)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Fees</span>
                  <span className="text-sm font-medium text-text-primary">
                    {venue.fees}%
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-text-secondary">Est. Slippage</span>
                  <span className="text-sm font-medium text-text-primary">
                    {venue.slippage}%
                  </span>
                </div>
              </div>

              {selectedVenue === venue.name && (
                <div className="mt-4 pt-3 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary">Confidence</span>
                    <span className="text-sm font-medium text-text-primary">
                      {(venue.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-bg rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getConfidenceColor(venue.confidence)}`}
                      style={{ width: `${venue.confidence * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary">
              {venues.length}
            </p>
            <p className="text-sm text-text-secondary">Active Venues</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary">
              {formatCurrency(venues.reduce((sum, v) => sum + v.liquidity, 0), 0)}
            </p>
            <p className="text-sm text-text-secondary">Total Liquidity</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary">
              {formatCurrency(venues.reduce((sum, v) => sum + v.volume24h, 0), 0)}
            </p>
            <p className="text-sm text-text-secondary">24h Volume</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-text-primary">
              {((venues.reduce((sum, v) => sum + v.confidence, 0) / venues.length) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-text-secondary">Avg Confidence</p>
          </div>
        </div>
      </div>
    </div>
  );
}
