'use client';

import { useState } from 'react';
import { Menu, Search, Bell, User, ChevronDown } from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-sm border-b border-border">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-bg transition-colors lg:hidden"
          >
            <Menu className="h-5 w-5 text-text-secondary" />
          </button>

          {/* Search */}
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search assets, protocols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10 pr-4 py-2 bg-bg border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-bg transition-colors">
            <Bell className="h-5 w-5 text-text-secondary" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-danger rounded-full"></span>
          </button>

          {/* Wallet Connection */}
          <Wallet>
            <ConnectWallet className="btn-primary">
              <Avatar className="h-6 w-6" />
              <Name className="hidden sm:block" />
            </ConnectWallet>
          </Wallet>

          {/* User Menu */}
          <div className="relative">
            <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-bg transition-colors">
              <div className="h-8 w-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <ChevronDown className="h-4 w-4 text-text-secondary hidden sm:block" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
