import { NextRequest, NextResponse } from 'next/server';
import { Asset } from '@/lib/types';

// Mock data for demonstration - in production, this would fetch from Airstack/other APIs
const mockAssets: Asset[] = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2456.78,
    change24h: 3.45,
    volume24h: 15000000000,
    marketCap: 295000000000,
    liquidity: {
      totalLiquidity: 8200000000,
      venues: [
        {
          name: 'Uniswap V3',
          protocol: 'uniswap-v3',
          liquidity: 3200000000,
          volume24h: 6000000000,
          fees: 0.003,
          slippage: 0.12,
          confidence: 0.95
        },
        {
          name: 'Curve',
          protocol: 'curve',
          liquidity: 2100000000,
          volume24h: 3500000000,
          fees: 0.004,
          slippage: 0.08,
          confidence: 0.92
        },
        {
          name: 'Balancer',
          protocol: 'balancer',
          liquidity: 1500000000,
          volume24h: 2200000000,
          fees: 0.0025,
          slippage: 0.15,
          confidence: 0.88
        },
        {
          name: 'SushiSwap',
          protocol: 'sushiswap',
          liquidity: 900000000,
          volume24h: 1800000000,
          fees: 0.003,
          slippage: 0.18,
          confidence: 0.85
        },
        {
          name: 'Bancor',
          protocol: 'bancor',
          liquidity: 500000000,
          volume24h: 1500000000,
          fees: 0.002,
          slippage: 0.22,
          confidence: 0.82
        }
      ],
      depth: {
        bids: [
          { price: 2456.50, size: 150.5, cumulative: 150.5 },
          { price: 2456.00, size: 200.3, cumulative: 350.8 },
          { price: 2455.50, size: 180.7, cumulative: 531.5 }
        ],
        asks: [
          { price: 2457.00, size: 120.2, cumulative: 120.2 },
          { price: 2457.50, size: 190.8, cumulative: 311.0 },
          { price: 2458.00, size: 165.4, cumulative: 476.4 }
        ]
      },
      concentration: 0.75,
      stability: 0.88
    }
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    price: 1.0002,
    change24h: 0.01,
    volume24h: 8500000000,
    marketCap: 34000000000,
    liquidity: {
      totalLiquidity: 12000000000,
      venues: [
        {
          name: 'Curve',
          protocol: 'curve',
          liquidity: 5500000000,
          volume24h: 4200000000,
          fees: 0.0004,
          slippage: 0.02,
          confidence: 0.98
        },
        {
          name: 'Uniswap V3',
          protocol: 'uniswap-v3',
          liquidity: 3800000000,
          volume24h: 2800000000,
          fees: 0.0005,
          slippage: 0.03,
          confidence: 0.96
        },
        {
          name: 'Aave',
          protocol: 'aave',
          liquidity: 2700000000,
          volume24h: 1500000000,
          fees: 0.0003,
          slippage: 0.01,
          confidence: 0.94
        }
      ],
      depth: {
        bids: [
          { price: 1.0001, size: 500000, cumulative: 500000 },
          { price: 1.0000, size: 750000, cumulative: 1250000 }
        ],
        asks: [
          { price: 1.0003, size: 480000, cumulative: 480000 },
          { price: 1.0004, size: 620000, cumulative: 1100000 }
        ]
      },
      concentration: 0.92,
      stability: 0.98
    }
  },
  {
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    price: 67234.56,
    change24h: 2.18,
    volume24h: 2800000000,
    marketCap: 10500000000,
    liquidity: {
      totalLiquidity: 1800000000,
      venues: [
        {
          name: 'Uniswap V3',
          protocol: 'uniswap-v3',
          liquidity: 850000000,
          volume24h: 1200000000,
          fees: 0.003,
          slippage: 0.25,
          confidence: 0.91
        },
        {
          name: 'Curve',
          protocol: 'curve',
          liquidity: 520000000,
          volume24h: 800000000,
          fees: 0.004,
          slippage: 0.18,
          confidence: 0.89
        },
        {
          name: 'Balancer',
          protocol: 'balancer',
          liquidity: 430000000,
          volume24h: 800000000,
          fees: 0.0025,
          slippage: 0.32,
          confidence: 0.86
        }
      ],
      depth: {
        bids: [
          { price: 67230.00, size: 2.5, cumulative: 2.5 },
          { price: 67225.00, size: 3.2, cumulative: 5.7 }
        ],
        asks: [
          { price: 67240.00, size: 2.1, cumulative: 2.1 },
          { price: 67245.00, size: 2.8, cumulative: 4.9 }
        ]
      },
      concentration: 0.68,
      stability: 0.82
    }
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol');
    
    if (symbol) {
      const asset = mockAssets.find(a => a.symbol.toLowerCase() === symbol.toLowerCase());
      if (!asset) {
        return NextResponse.json(
          { success: false, error: 'Asset not found' },
          { status: 404 }
        );
      }
      return NextResponse.json({
        success: true,
        data: asset,
        timestamp: Date.now()
      });
    }
    
    return NextResponse.json({
      success: true,
      data: mockAssets,
      timestamp: Date.now()
    });
  } catch (error) {
    console.error('Assets API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
