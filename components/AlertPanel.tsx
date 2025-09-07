'use client';

import { useState } from 'react';
import { Bell, BellOff, Clock, CheckCircle, AlertTriangle, X } from 'lucide-react';
import { Alert } from '@/lib/types';
import { formatTimeAgo } from '@/lib/utils';

interface AlertPanelProps {
  alerts: Alert[];
  onDismiss?: (alertId: string) => void;
  onToggle?: (alertId: string) => void;
}

export function AlertPanel({ alerts, onDismiss, onToggle }: AlertPanelProps) {
  const [filter, setFilter] = useState<'all' | 'active' | 'triggered'>('all');

  const filteredAlerts = alerts.filter(alert => {
    switch (filter) {
      case 'active':
        return alert.isActive && alert.status === 'pending';
      case 'triggered':
        return alert.status === 'triggered';
      default:
        return true;
    }
  });

  const getAlertIcon = (alert: Alert) => {
    switch (alert.status) {
      case 'triggered':
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-text-secondary" />;
      default:
        return <CheckCircle className="h-5 w-5 text-success" />;
    }
  };

  const getAlertTypeLabel = (type: Alert['alertType']) => {
    switch (type) {
      case 'liquidity_shift':
        return 'Liquidity Shift';
      case 'price_movement':
        return 'Price Movement';
      case 'yield_opportunity':
        return 'Yield Opportunity';
      case 'execution_optimal':
        return 'Optimal Execution';
      default:
        return 'Alert';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-success';
    if (confidence >= 0.6) return 'text-warning';
    return 'text-danger';
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-text-primary">
            Predictive Alerts
          </h3>
          <p className="text-text-secondary">
            AI-powered market insights and notifications
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex gap-2">
          {(['all', 'active', 'triggered'] as const).map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                filter === filterType
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-8">
            <Bell className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No alerts match your filter</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.alertId}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                alert.status === 'triggered'
                  ? 'border-warning bg-warning/5'
                  : 'border-border hover:border-border/60'
              }`}
            >
              <div className="flex items-start gap-4">
                {getAlertIcon(alert)}
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-text-primary">
                      {getAlertTypeLabel(alert.alertType)}
                    </h4>
                    <span className="text-sm text-text-secondary">
                      {alert.assetSymbol}
                    </span>
                    <span className={`text-sm font-medium ${getConfidenceColor(alert.confidence)}`}>
                      {(alert.confidence * 100).toFixed(0)}% confidence
                    </span>
                  </div>
                  
                  <p className="text-sm text-text-secondary mb-2">
                    {alert.message}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <span>{formatTimeAgo(alert.timestamp.getTime())}</span>
                    <span className={`px-2 py-1 rounded-full ${
                      alert.status === 'triggered' ? 'bg-warning/20 text-warning' :
                      alert.status === 'pending' ? 'bg-text-secondary/20 text-text-secondary' :
                      'bg-success/20 text-success'
                    }`}>
                      {alert.status}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {onToggle && (
                    <button
                      onClick={() => onToggle(alert.alertId)}
                      className="p-2 rounded-lg hover:bg-surface/50 transition-colors"
                      title={alert.isActive ? 'Disable alert' : 'Enable alert'}
                    >
                      {alert.isActive ? (
                        <Bell className="h-4 w-4 text-primary" />
                      ) : (
                        <BellOff className="h-4 w-4 text-text-secondary" />
                      )}
                    </button>
                  )}
                  
                  {onDismiss && alert.status === 'triggered' && (
                    <button
                      onClick={() => onDismiss(alert.alertId)}
                      className="p-2 rounded-lg hover:bg-surface/50 transition-colors"
                      title="Dismiss alert"
                    >
                      <X className="h-4 w-4 text-text-secondary" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create new alert button */}
      <div className="mt-6 pt-4 border-t border-border">
        <button className="w-full btn-outline">
          Create New Alert
        </button>
      </div>
    </div>
  );
}
