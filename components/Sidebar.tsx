'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BarChart3, 
  Map, 
  Bell, 
  Zap, 
  TrendingUp, 
  PieChart, 
  Settings2,
  X,
  Compass
} from 'lucide-react';
import { NAVIGATION_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const iconMap = {
  BarChart3,
  Map,
  Bell,
  Zap,
  TrendingUp,
  PieChart,
  Settings2
};

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col"
        aria-label="Main navigation"
      >
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-surface border-r border-border px-6 py-4">
          {/* Logo */}
          <div className="flex h-16 shrink-0 items-center gap-3">
            <div 
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent"
              aria-hidden="true"
            >
              <Compass className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-text-primary">Liquidity</h1>
              <p className="text-sm text-text-secondary">Compass</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col" aria-label="Main navigation">
            <ul role="list" className="flex flex-1 flex-col gap-y-2">
              {NAVIGATION_ITEMS.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                const isActive = pathname === item.href;
                
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className={cn(
                        'sidebar-item',
                        isActive && 'active'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={`${item.label}${item.badge ? ` (${item.badge} notifications)` : ''}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span 
                          className="bg-primary text-white text-xs px-2 py-1 rounded-full"
                          aria-label={`${item.badge} notifications`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Subscription Status */}
          <div className="glass-card p-4" role="region" aria-label="Subscription status">
            <div className="flex items-center gap-3 mb-3">
              <div 
                className="h-2 w-2 bg-success rounded-full"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-text-primary">Premium Plan</span>
            </div>
            <p className="text-xs text-text-secondary mb-3">
              Unlimited access to all features
            </p>
            <button 
              className="w-full btn-outline text-xs py-2 touch-manipulation"
              aria-label="Manage subscription settings"
            >
              Manage Subscription
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 z-50 flex w-64 flex-col transition-transform duration-300 lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Main navigation"
        aria-hidden={!isOpen}
      >
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-surface border-r border-border px-6 py-4">
          {/* Mobile Header */}
          <div className="flex h-16 shrink-0 items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent"
                aria-hidden="true"
              >
                <Compass className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-text-primary">Liquidity</h1>
                <p className="text-sm text-text-secondary">Compass</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-surface/50 transition-colors touch-manipulation"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5 text-text-secondary" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex flex-1 flex-col" aria-label="Main navigation">
            <ul role="list" className="flex flex-1 flex-col gap-y-2">
              {NAVIGATION_ITEMS.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                const isActive = pathname === item.href;
                
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        'sidebar-item touch-manipulation',
                        isActive && 'active'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={`${item.label}${item.badge ? ` (${item.badge} notifications)` : ''}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span 
                          className="bg-primary text-white text-xs px-2 py-1 rounded-full"
                          aria-label={`${item.badge} notifications`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Subscription Status */}
          <div className="glass-card p-4" role="region" aria-label="Subscription status">
            <div className="flex items-center gap-3 mb-3">
              <div 
                className="h-2 w-2 bg-success rounded-full"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-text-primary">Premium Plan</span>
            </div>
            <p className="text-xs text-text-secondary mb-3">
              Unlimited access to all features
            </p>
            <button 
              className="w-full btn-outline text-xs py-2 touch-manipulation"
              aria-label="Manage subscription settings"
            >
              Manage Subscription
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
