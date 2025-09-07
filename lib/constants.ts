export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'BarChart3', href: '/' },
  { id: 'liquidity', label: 'Liquidity Map', icon: 'Map', href: '/liquidity' },
  { id: 'alerts', label: 'Alerts', icon: 'Bell', href: '/alerts', badge: 2 },
  { id: 'execution', label: 'Execution', icon: 'Zap', href: '/execution' },
  { id: 'yield', label: 'Yield Finder', icon: 'TrendingUp', href: '/yield' },
  { id: 'portfolio', label: 'Portfolio', icon: 'PieChart', href: '/portfolio' },
  { id: 'settings', label: 'Settings', icon: 'Settings2', href: '/settings' },
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'monthly' as const,
    features: [
      'Basic liquidity insights',
      '1 watchlist',
      '5 alerts per month',
      'Community support'
    ],
    limits: {
      watchlists: 1,
      alerts: 5,
      apiCalls: 1000
    }
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 10,
    interval: 'monthly' as const,
    features: [
      'Advanced liquidity analytics',
      '5 watchlists',
      'Unlimited alerts',
      'Email support',
      'Basic execution routing'
    ],
    limits: {
      watchlists: 5,
      alerts: -1, // unlimited
      apiCalls: 10000
    }
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 25,
    interval: 'monthly' as const,
    features: [
      'AI-powered predictions',
      'Unlimited watchlists',
      'Priority alerts',
      'Advanced execution routing',
      'Yield optimization',
      'Priority support',
      'API access'
    ],
    limits: {
      watchlists: -1, // unlimited
      alerts: -1, // unlimited
      apiCalls: 100000
    }
  }
];

export const SUPPORTED_ASSETS = [
  'ETH', 'USDC', 'USDT', 'DAI', 'WBTC', 'UNI', 'AAVE', 'COMP', 'MKR', 'SNX',
  'LINK', 'CRV', 'BAL', 'SUSHI', 'YFI', 'MATIC', 'FTM', 'AVAX', 'BNB', 'ADA'
];

export const LIQUIDITY_VENUES = [
  'Uniswap V2', 'Uniswap V3', 'SushiSwap', 'Curve', 'Balancer', '1inch',
  'Kyber', 'Bancor', 'Aave', 'Compound', 'MakerDAO', 'Yearn', 'Convex'
];

export const RISK_LEVELS = {
  1: { label: 'Very Low', color: 'text-success' },
  2: { label: 'Low', color: 'text-success' },
  3: { label: 'Low-Medium', color: 'text-success' },
  4: { label: 'Medium', color: 'text-warning' },
  5: { label: 'Medium', color: 'text-warning' },
  6: { label: 'Medium-High', color: 'text-warning' },
  7: { label: 'High', color: 'text-danger' },
  8: { label: 'High', color: 'text-danger' },
  9: { label: 'Very High', color: 'text-danger' },
  10: { label: 'Extreme', color: 'text-danger' }
};

export const CHART_COLORS = {
  primary: 'hsl(240 80% 50%)',
  accent: 'hsl(170 60% 45%)',
  success: 'hsl(142 76% 36%)',
  warning: 'hsl(38 92% 50%)',
  danger: 'hsl(0 84% 60%)',
  neutral: 'hsl(220 10% 75%)'
};
