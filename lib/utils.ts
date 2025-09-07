import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number, decimals: number = 2): string {
  if (value >= 1e9) {
    return `${(value / 1e9).toFixed(decimals)}B`;
  }
  if (value >= 1e6) {
    return `${(value / 1e6).toFixed(decimals)}M`;
  }
  if (value >= 1e3) {
    return `${(value / 1e3).toFixed(decimals)}K`;
  }
  return value.toFixed(decimals);
}

export function formatTimeAgo(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return `${seconds}s ago`;
}

export function calculateSlippage(amount: number, liquidity: number): number {
  // Simplified slippage calculation
  const impact = amount / liquidity;
  return Math.min(impact * 100, 50); // Cap at 50%
}

export function getRiskColor(riskScore: number): string {
  if (riskScore <= 3) return 'text-success';
  if (riskScore <= 6) return 'text-warning';
  return 'text-danger';
}

export function getLiquidityColor(liquidityScore: number): string {
  if (liquidityScore >= 8) return 'text-success';
  if (liquidityScore >= 5) return 'text-warning';
  return 'text-danger';
}

export function generateMockData() {
  return {
    assets: [
      {
        symbol: 'ETH',
        name: 'Ethereum',
        price: 2456.78,
        change24h: 3.45,
        volume24h: 15600000000,
        marketCap: 295000000000,
        liquidity: {
          totalLiquidity: 2400000000,
          venues: [
            { name: 'Uniswap V3', protocol: 'uniswap', liquidity: 850000000, volume24h: 6200000000, fees: 0.3, slippage: 0.12, confidence: 0.95 },
            { name: 'Curve', protocol: 'curve', liquidity: 620000000, volume24h: 3800000000, fees: 0.04, slippage: 0.08, confidence: 0.92 },
            { name: 'Balancer', protocol: 'balancer', liquidity: 380000000, volume24h: 2100000000, fees: 0.25, slippage: 0.15, confidence: 0.88 },
            { name: 'SushiSwap', protocol: 'sushiswap', liquidity: 290000000, volume24h: 1800000000, fees: 0.3, slippage: 0.18, confidence: 0.85 },
            { name: '1inch', protocol: '1inch', liquidity: 260000000, volume24h: 1700000000, fees: 0.1, slippage: 0.14, confidence: 0.87 }
          ],
          depth: {
            bids: Array.from({ length: 20 }, (_, i) => ({
              price: 2456.78 - (i * 0.5),
              size: Math.random() * 100 + 10,
              cumulative: 0
            })),
            asks: Array.from({ length: 20 }, (_, i) => ({
              price: 2456.78 + (i * 0.5),
              size: Math.random() * 100 + 10,
              cumulative: 0
            }))
          },
          concentration: 0.78,
          stability: 0.85
        }
      },
      {
        symbol: 'USDC',
        name: 'USD Coin',
        price: 1.0002,
        change24h: 0.01,
        volume24h: 8900000000,
        marketCap: 32000000000,
        liquidity: {
          totalLiquidity: 5200000000,
          venues: [
            { name: 'Curve', protocol: 'curve', liquidity: 1800000000, volume24h: 4200000000, fees: 0.04, slippage: 0.02, confidence: 0.98 },
            { name: 'Uniswap V3', protocol: 'uniswap', liquidity: 1200000000, volume24h: 2800000000, fees: 0.05, slippage: 0.03, confidence: 0.96 },
            { name: 'Aave', protocol: 'aave', liquidity: 950000000, volume24h: 1200000000, fees: 0.1, slippage: 0.01, confidence: 0.94 },
            { name: 'Compound', protocol: 'compound', liquidity: 780000000, volume24h: 500000000, fees: 0.15, slippage: 0.02, confidence: 0.91 },
            { name: 'MakerDAO', protocol: 'makerdao', liquidity: 470000000, volume24h: 200000000, fees: 0.2, slippage: 0.04, confidence: 0.89 }
          ],
          depth: {
            bids: Array.from({ length: 20 }, (_, i) => ({
              price: 1.0002 - (i * 0.0001),
              size: Math.random() * 1000 + 100,
              cumulative: 0
            })),
            asks: Array.from({ length: 20 }, (_, i) => ({
              price: 1.0002 + (i * 0.0001),
              size: Math.random() * 1000 + 100,
              cumulative: 0
            }))
          },
          concentration: 0.92,
          stability: 0.98
        }
      }
    ],
    alerts: [
      {
        alertId: '1',
        userId: 'user1',
        assetSymbol: 'ETH',
        alertType: 'liquidity_shift' as const,
        threshold: 0.15,
        isActive: true,
        timestamp: new Date(Date.now() - 300000),
        status: 'triggered' as const,
        message: 'Significant liquidity increase detected on Uniswap V3',
        confidence: 0.89
      },
      {
        alertId: '2',
        userId: 'user1',
        assetSymbol: 'USDC',
        alertType: 'yield_opportunity' as const,
        threshold: 0.05,
        isActive: true,
        timestamp: new Date(Date.now() - 600000),
        status: 'pending' as const,
        message: 'New high-yield opportunity available on Aave',
        confidence: 0.92
      }
    ],
    yieldOpportunities: [
      {
        opportunityId: '1',
        protocol: 'Aave',
        asset: 'USDC',
        apy: 4.25,
        tvl: 1200000000,
        riskScore: 2,
        liquidityScore: 9,
        minimumDeposit: 100,
        lockupPeriod: 0,
        category: 'lending' as const
      },
      {
        opportunityId: '2',
        protocol: 'Compound',
        asset: 'ETH',
        apy: 3.8,
        tvl: 850000000,
        riskScore: 3,
        liquidityScore: 8,
        minimumDeposit: 0.1,
        lockupPeriod: 0,
        category: 'lending' as const
      }
    ]
  };
}
