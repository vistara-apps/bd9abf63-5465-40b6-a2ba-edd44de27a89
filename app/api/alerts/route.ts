import { NextRequest, NextResponse } from 'next/server';
import { Alert } from '@/lib/types';

// Mock alerts data - in production, this would be stored in a database
const mockAlerts: Alert[] = [
  {
    alertId: 'alert-1',
    userId: 'user-1',
    assetSymbol: 'ETH',
    alertType: 'liquidity_shift',
    threshold: 0.15,
    isActive: true,
    timestamp: new Date('2024-01-15T10:30:00Z'),
    status: 'triggered',
    message: 'ETH liquidity concentration increased by 18% on Uniswap V3. Consider optimizing execution routes.',
    confidence: 0.92
  },
  {
    alertId: 'alert-2',
    userId: 'user-1',
    assetSymbol: 'USDC',
    alertType: 'yield_opportunity',
    threshold: 0.05,
    isActive: true,
    timestamp: new Date('2024-01-15T09:15:00Z'),
    status: 'triggered',
    message: 'New high-yield opportunity detected: Aave USDC lending at 8.2% APY with low risk score.',
    confidence: 0.88
  },
  {
    alertId: 'alert-3',
    userId: 'user-1',
    assetSymbol: 'WBTC',
    alertType: 'execution_optimal',
    threshold: 0.1,
    isActive: true,
    timestamp: new Date('2024-01-15T08:45:00Z'),
    status: 'pending',
    message: 'Optimal execution window detected for WBTC. Slippage reduced to 0.18% across multiple venues.',
    confidence: 0.95
  },
  {
    alertId: 'alert-4',
    userId: 'user-1',
    assetSymbol: 'ETH',
    alertType: 'price_movement',
    threshold: 0.05,
    isActive: false,
    timestamp: new Date('2024-01-15T07:20:00Z'),
    status: 'dismissed',
    message: 'ETH price movement of 5.2% detected. Liquidity patterns suggest continued volatility.',
    confidence: 0.85
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'user-1';
    const status = searchParams.get('status');
    const assetSymbol = searchParams.get('assetSymbol');
    
    let filteredAlerts = mockAlerts.filter(alert => alert.userId === userId);
    
    if (status) {
      filteredAlerts = filteredAlerts.filter(alert => alert.status === status);
    }
    
    if (assetSymbol) {
      filteredAlerts = filteredAlerts.filter(alert => 
        alert.assetSymbol.toLowerCase() === assetSymbol.toLowerCase()
      );
    }
    
    return NextResponse.json({
      success: true,
      data: filteredAlerts,
      timestamp: Date.now()
    });
  } catch (error) {
    console.error('Alerts API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, assetSymbol, alertType, threshold } = body;
    
    if (!userId || !assetSymbol || !alertType || threshold === undefined) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    const newAlert: Alert = {
      alertId: `alert-${Date.now()}`,
      userId,
      assetSymbol,
      alertType,
      threshold,
      isActive: true,
      timestamp: new Date(),
      status: 'pending',
      message: `Alert created for ${assetSymbol} ${alertType} with threshold ${threshold}`,
      confidence: 0.9
    };
    
    // In production, save to database
    mockAlerts.push(newAlert);
    
    return NextResponse.json({
      success: true,
      data: newAlert,
      timestamp: Date.now()
    });
  } catch (error) {
    console.error('Create alert error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { alertId, isActive, status } = body;
    
    if (!alertId) {
      return NextResponse.json(
        { success: false, error: 'Alert ID is required' },
        { status: 400 }
      );
    }
    
    const alertIndex = mockAlerts.findIndex(alert => alert.alertId === alertId);
    if (alertIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Alert not found' },
        { status: 404 }
      );
    }
    
    if (isActive !== undefined) {
      mockAlerts[alertIndex].isActive = isActive;
    }
    
    if (status) {
      mockAlerts[alertIndex].status = status;
    }
    
    return NextResponse.json({
      success: true,
      data: mockAlerts[alertIndex],
      timestamp: Date.now()
    });
  } catch (error) {
    console.error('Update alert error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
