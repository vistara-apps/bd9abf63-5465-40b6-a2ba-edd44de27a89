'use client';

import { useState, useRef, useEffect } from 'react';
import { Menu, Search, Bell, User, ChevronDown, X } from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus search input when mobile search is opened
  useEffect(() => {
    if (showMobileSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showMobileSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Handle search logic here
      console.log('Searching for:', searchQuery);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-sm border-b border-border">
      <div className="flex h-14 sm:h-16 items-center justify-between px-3 sm:px-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center gap-2 sm:gap-4 flex-1">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-surface/50 transition-colors lg:hidden touch-manipulation"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5 text-text-secondary" />
          </button>

          {/* Desktop Search */}
          <form onSubmit={handleSearchSubmit} className="relative hidden sm:block flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary pointer-events-none" />
            <input
              type="text"
              placeholder="Search assets, protocols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10 pr-4 py-2 w-full"
              aria-label="Search assets and protocols"
            />
          </form>

          {/* Mobile Search Button */}
          <button
            onClick={() => setShowMobileSearch(true)}
            className="p-2 rounded-lg hover:bg-surface/50 transition-colors sm:hidden touch-manipulation"
            aria-label="Open search"
          >
            <Search className="h-5 w-5 text-text-secondary" />
          </button>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-1 sm:gap-3">
          {/* Notifications */}
          <button 
            className="relative p-2 rounded-lg hover:bg-surface/50 transition-colors touch-manipulation"
            aria-label={`Notifications ${notificationCount > 0 ? `(${notificationCount} unread)` : ''}`}
          >
            <Bell className="h-5 w-5 text-text-secondary" />
            {notificationCount > 0 && (
              <span 
                className="absolute -top-1 -right-1 h-3 w-3 bg-danger rounded-full"
                aria-hidden="true"
              />
            )}
          </button>

          {/* Wallet Connection */}
          <div className="hidden xs:block">
            <Wallet>
              <ConnectWallet className="btn-primary text-sm px-3 py-2 sm:px-6 sm:py-3">
                <Avatar className="h-5 w-5 sm:h-6 sm:w-6" />
                <Name className="hidden sm:block" />
              </ConnectWallet>
            </Wallet>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button 
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-surface/50 transition-colors touch-manipulation"
              aria-label="User menu"
            >
              <div className="h-7 w-7 sm:h-8 sm:w-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <User className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
              <ChevronDown className="h-4 w-4 text-text-secondary hidden sm:block" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="fixed inset-0 z-50 bg-background sm:hidden">
          <div className="flex items-center gap-4 p-4 border-b border-border">
            <button
              onClick={() => setShowMobileSearch(false)}
              className="p-2 rounded-lg hover:bg-surface/50 transition-colors touch-manipulation"
              aria-label="Close search"
            >
              <X className="h-5 w-5 text-text-secondary" />
            </button>
            <form onSubmit={handleSearchSubmit} className="flex-1">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search assets, protocols..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field w-full"
                aria-label="Search assets and protocols"
              />
            </form>
          </div>
          
          {/* Mobile Wallet Connection */}
          <div className="p-4 xs:hidden">
            <Wallet>
              <ConnectWallet className="btn-primary w-full justify-center">
                <Avatar className="h-5 w-5" />
                <span>Connect Wallet</span>
              </ConnectWallet>
            </Wallet>
          </div>
        </div>
      )}
    </header>
  );
}
