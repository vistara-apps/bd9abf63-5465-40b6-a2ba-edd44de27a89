import { NextRequest, NextResponse } from 'next/server';
import { YieldOpportunity } from '@/lib/types';

// Mock yield opportunities - in production, this would aggregate from multiple DeFi protocols
const mockYieldOpportunities: YieldOpportunity[] = [
  {
    opportunityId: 'yield-1',
    protocol: 'Aave',
    asset: 'USDC',
    apy: 8.2,
    tvl: 2800000000,
    riskScore: 3,
    liquidityScore: 9,
    minimumDeposit: 100,
    lockupPeriod: 0,
    category: 'lending'
  },
  {
    opportunityId: 'yield-2',
    protocol: 'Compound',
    asset: 'ETH',
    apy: 6.8,
    tvl: 1500000000,
    riskScore: 4,
    liquidityScore: 8,
    minimumDeposit: 0.1,
    lockupPeriod: 0,
    category: 'lending'
  },
  {
    opportunityId: 'yield-3',
    protocol: 'Uniswap V3',
    asset: 'ETH/USDC',
    apy: 12.5,
    tvl: 850000000,
    riskScore: 6,
    liquidityScore: 7,
    minimumDeposit: 1000,
    lockupPeriod: 0,
    category: 'liquidity_mining'
  },
  {
    opportunityId: 'yield-4',
    protocol: 'Curve',
    asset: 'stETH',
    apy: 9.4,
    tvl: 3200000000,
    riskScore: 5,
    liquidityScore: 8,
    minimumDeposit: 0.5,
    lockupPeriod: 0,
    category: 'yield_farming'
  },
  {
    opportunityId: 'yield-5',
    protocol: 'Lido',
    asset: 'ETH',
    apy: 5.2,
    tvl: 12000000000,
    riskScore: 2,
    liquidityScore: 9,
    minimumDeposit: 0.01,
    lockupPeriod: 0,
    category: 'staking'
  },
  {
    opportunityId: 'yield-6',
    protocol: 'Yearn Finance',
    asset: 'WBTC',
    apy: 7.8,
    tvl: 450000000,
    riskScore: 5,
    liquidityScore: 6,
    minimumDeposit: 0.01,
    lockupPeriod: 0,
    category: 'yield_farming'
  },
  {
    opportunityId: 'yield-7',
    protocol: 'Convex',
    asset: 'CRV',
    apy: 15.3,
    tvl: 680000000,
    riskScore: 7,
    liquidityScore: 5,
    minimumDeposit: 100,
    lockupPeriod: 14,
    category: 'yield_farming'
  },
  {
    opportunityId: 'yield-8',
    protocol: 'Balancer',
    asset: 'BAL/ETH',
    apy: 11.2,
    tvl: 320000000,
    riskScore: 6,
    liquidityScore: 6,
    minimumDeposit: 500,
    lockupPeriod: 0,
    category: 'liquidity_mining'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const asset = searchParams.get('asset');
    const category = searchParams.get('category');
    const minApy = parseFloat(searchParams.get('minApy') || '0');
    const maxRisk = parseInt(searchParams.get('maxRisk') || '10');
    const minLiquidity = parseInt(searchParams.get('minLiquidity') || '0');
    const sortBy = searchParams.get('sortBy') || 'apy'; // apy, risk, liquidity, tvl
    const sortOrder = searchParams.get('sortOrder') || 'desc'; // asc, desc
    
    let filteredOpportunities = [...mockYieldOpportunities];
    
    // Apply filters
    if (asset) {
      filteredOpportunities = filteredOpportunities.filter(opp => 
        opp.asset.toLowerCase().includes(asset.toLowerCase())
      );
    }
    
    if (category) {
      filteredOpportunities = filteredOpportunities.filter(opp => 
        opp.category === category
      );
    }
    
    filteredOpportunities = filteredOpportunities.filter(opp => 
      opp.apy >= minApy && 
      opp.riskScore <= maxRisk && 
      opp.liquidityScore >= minLiquidity
    );
    
    // Apply sorting
    filteredOpportunities.sort((a, b) => {
      let aValue: number, bValue: number;
      
      switch (sortBy) {
        case 'risk':
          aValue = a.riskScore;
          bValue = b.riskScore;
          break;
        case 'liquidity':
          aValue = a.liquidityScore;
          bValue = b.liquidityScore;
          break;
        case 'tvl':
          aValue = a.tvl;
          bValue = b.tvl;
          break;
        case 'apy':
        default:
          aValue = a.apy;
          bValue = b.apy;
          break;
      }
      
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });
    
    return NextResponse.json({
      success: true,
      data: filteredOpportunities,
      timestamp: Date.now(),
      filters: {
        asset,
        category,
        minApy,
        maxRisk,
        minLiquidity,
        sortBy,
        sortOrder
      }
    });
  } catch (error) {
    console.error('Yield API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { riskTolerance, preferredAssets, minimumApy } = body;
    
    // AI-powered yield opportunity recommendation
    let recommendations = [...mockYieldOpportunities];
    
    // Filter by risk tolerance
    if (riskTolerance === 'conservative') {
      recommendations = recommendations.filter(opp => opp.riskScore <= 3);
    } else if (riskTolerance === 'moderate') {
      recommendations = recommendations.filter(opp => opp.riskScore <= 6);
    }
    // aggressive = no risk filter
    
    // Filter by preferred assets
    if (preferredAssets && preferredAssets.length > 0) {
      recommendations = recommendations.filter(opp => 
        preferredAssets.some((asset: string) => 
          opp.asset.toLowerCase().includes(asset.toLowerCase())
        )
      );
    }
    
    // Filter by minimum APY
    if (minimumApy) {
      recommendations = recommendations.filter(opp => opp.apy >= minimumApy);
    }
    
    // Sort by risk-adjusted return (APY / risk score)
    recommendations.sort((a, b) => {
      const aScore = a.apy / Math.max(a.riskScore, 1);
      const bScore = b.apy / Math.max(b.riskScore, 1);
      return bScore - aScore;
    });
    
    // Return top 5 recommendations
    const topRecommendations = recommendations.slice(0, 5);
    
    return NextResponse.json({
      success: true,
      data: topRecommendations,
      timestamp: Date.now(),
      criteria: {
        riskTolerance,
        preferredAssets,
        minimumApy
      }
    });
  } catch (error) {
    console.error('Yield recommendation error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
