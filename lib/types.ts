// User and Authentication Types
export interface User {
  userId: string;
  walletAddress: string;
  subscriptionStatus: 'free' | 'basic' | 'premium';
  riskToleranceProfile: 'conservative' | 'moderate' | 'aggressive';
  createdAt: Date;
  updatedAt: Date;
}

// Asset and Watchlist Types
export interface AssetWatchlist {
  watchlistId: string;
  userId: string;
  assetSymbol: string;
  marketPreference: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Asset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  liquidity: LiquidityData;
}

// Liquidity Types
export interface LiquidityData {
  totalLiquidity: number;
  venues: LiquidityVenue[];
  depth: {
    bids: OrderBookLevel[];
    asks: OrderBookLevel[];
  };
  concentration: number; // 0-1 scale
  stability: number; // 0-1 scale
}

export interface LiquidityVenue {
  name: string;
  protocol: string;
  liquidity: number;
  volume24h: number;
  fees: number;
  slippage: number;
  confidence: number;
}

export interface OrderBookLevel {
  price: number;
  size: number;
  cumulative: number;
}

// Alert Types
export interface Alert {
  alertId: string;
  userId: string;
  assetSymbol: string;
  alertType: 'liquidity_shift' | 'price_movement' | 'yield_opportunity' | 'execution_optimal';
  threshold: number;
  isActive: boolean;
  timestamp: Date;
  status: 'pending' | 'triggered' | 'dismissed';
  message: string;
  confidence: number;
}

// Execution Types
export interface ExecutionHistory {
  executionId: string;
  userId: string;
  asset: string;
  venue: string;
  orderType: 'market' | 'limit' | 'stop';
  amount: number;
  slippage: number;
  cost: number;
  timestamp: Date;
  status: 'completed' | 'failed' | 'pending';
}

export interface ExecutionRoute {
  routeId: string;
  asset: string;
  amount: number;
  venues: ExecutionStep[];
  estimatedSlippage: number;
  estimatedCost: number;
  estimatedTime: number;
  confidence: number;
}

export interface ExecutionStep {
  venue: string;
  percentage: number;
  estimatedPrice: number;
  estimatedSlippage: number;
  fees: number;
}

// Yield Opportunity Types
export interface YieldOpportunity {
  opportunityId: string;
  protocol: string;
  asset: string;
  apy: number;
  tvl: number;
  riskScore: number; // 0-10 scale
  liquidityScore: number; // 0-10 scale
  minimumDeposit: number;
  lockupPeriod: number; // in days
  category: 'lending' | 'staking' | 'liquidity_mining' | 'yield_farming';
}

// Chart and Visualization Types
export interface ChartDataPoint {
  timestamp: number;
  value: number;
  volume?: number;
  liquidity?: number;
}

export interface HeatmapData {
  venue: string;
  liquidity: number;
  volume: number;
  efficiency: number;
  color: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
  timestamp: number;
}

// Component Props Types
export interface DashboardMetric {
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  format?: 'currency' | 'percentage' | 'number';
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
}

// Subscription and Billing Types
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  limits: {
    watchlists: number;
    alerts: number;
    apiCalls: number;
  };
}
