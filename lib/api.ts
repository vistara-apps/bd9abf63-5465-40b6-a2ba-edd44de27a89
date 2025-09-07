import { Asset, Alert, ExecutionRoute, ExecutionHistory, YieldOpportunity, ApiResponse } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}/api${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Assets API
  async getAssets(): Promise<ApiResponse<Asset[]>> {
    return this.request<Asset[]>('/assets');
  }

  async getAsset(symbol: string): Promise<ApiResponse<Asset>> {
    return this.request<Asset>(`/assets?symbol=${symbol}`);
  }

  // Alerts API
  async getAlerts(params?: {
    userId?: string;
    status?: string;
    assetSymbol?: string;
  }): Promise<ApiResponse<Alert[]>> {
    const searchParams = new URLSearchParams();
    if (params?.userId) searchParams.append('userId', params.userId);
    if (params?.status) searchParams.append('status', params.status);
    if (params?.assetSymbol) searchParams.append('assetSymbol', params.assetSymbol);
    
    const query = searchParams.toString();
    return this.request<Alert[]>(`/alerts${query ? `?${query}` : ''}`);
  }

  async createAlert(alert: {
    userId: string;
    assetSymbol: string;
    alertType: Alert['alertType'];
    threshold: number;
  }): Promise<ApiResponse<Alert>> {
    return this.request<Alert>('/alerts', {
      method: 'POST',
      body: JSON.stringify(alert),
    });
  }

  async updateAlert(alertId: string, updates: {
    isActive?: boolean;
    status?: Alert['status'];
  }): Promise<ApiResponse<Alert>> {
    return this.request<Alert>('/alerts', {
      method: 'PATCH',
      body: JSON.stringify({ alertId, ...updates }),
    });
  }

  // Execution API
  async getOptimalRoute(asset: string, amount: number): Promise<ApiResponse<ExecutionRoute>> {
    return this.request<ExecutionRoute>(`/execution?asset=${asset}&amount=${amount}`);
  }

  async getExecutionHistory(userId: string): Promise<ApiResponse<ExecutionHistory[]>> {
    return this.request<ExecutionHistory[]>(`/execution?type=history&userId=${userId}`);
  }

  async executeOrder(order: {
    userId: string;
    asset: string;
    venue: string;
    orderType: ExecutionHistory['orderType'];
    amount: number;
  }): Promise<ApiResponse<ExecutionHistory>> {
    return this.request<ExecutionHistory>('/execution', {
      method: 'POST',
      body: JSON.stringify(order),
    });
  }

  // Yield API
  async getYieldOpportunities(filters?: {
    asset?: string;
    category?: string;
    minApy?: number;
    maxRisk?: number;
    minLiquidity?: number;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<ApiResponse<YieldOpportunity[]>> {
    const searchParams = new URLSearchParams();
    if (filters?.asset) searchParams.append('asset', filters.asset);
    if (filters?.category) searchParams.append('category', filters.category);
    if (filters?.minApy) searchParams.append('minApy', filters.minApy.toString());
    if (filters?.maxRisk) searchParams.append('maxRisk', filters.maxRisk.toString());
    if (filters?.minLiquidity) searchParams.append('minLiquidity', filters.minLiquidity.toString());
    if (filters?.sortBy) searchParams.append('sortBy', filters.sortBy);
    if (filters?.sortOrder) searchParams.append('sortOrder', filters.sortOrder);
    
    const query = searchParams.toString();
    return this.request<YieldOpportunity[]>(`/yield${query ? `?${query}` : ''}`);
  }

  async getYieldRecommendations(criteria: {
    riskTolerance: 'conservative' | 'moderate' | 'aggressive';
    preferredAssets?: string[];
    minimumApy?: number;
  }): Promise<ApiResponse<YieldOpportunity[]>> {
    return this.request<YieldOpportunity[]>('/yield', {
      method: 'POST',
      body: JSON.stringify(criteria),
    });
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Convenience hooks for React Query
export const apiQueries = {
  assets: () => ({
    queryKey: ['assets'],
    queryFn: () => apiClient.getAssets(),
    staleTime: 30000, // 30 seconds
  }),
  
  asset: (symbol: string) => ({
    queryKey: ['asset', symbol],
    queryFn: () => apiClient.getAsset(symbol),
    staleTime: 15000, // 15 seconds
  }),
  
  alerts: (params?: Parameters<typeof apiClient.getAlerts>[0]) => ({
    queryKey: ['alerts', params],
    queryFn: () => apiClient.getAlerts(params),
    staleTime: 10000, // 10 seconds
  }),
  
  executionHistory: (userId: string) => ({
    queryKey: ['executionHistory', userId],
    queryFn: () => apiClient.getExecutionHistory(userId),
    staleTime: 30000, // 30 seconds
  }),
  
  optimalRoute: (asset: string, amount: number) => ({
    queryKey: ['optimalRoute', asset, amount],
    queryFn: () => apiClient.getOptimalRoute(asset, amount),
    staleTime: 5000, // 5 seconds - routes change frequently
  }),
  
  yieldOpportunities: (filters?: Parameters<typeof apiClient.getYieldOpportunities>[0]) => ({
    queryKey: ['yieldOpportunities', filters],
    queryFn: () => apiClient.getYieldOpportunities(filters),
    staleTime: 60000, // 1 minute
  }),
  
  yieldRecommendations: (criteria: Parameters<typeof apiClient.getYieldRecommendations>[0]) => ({
    queryKey: ['yieldRecommendations', criteria],
    queryFn: () => apiClient.getYieldRecommendations(criteria),
    staleTime: 300000, // 5 minutes
  }),
};

// Error handling utilities
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public response?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const handleApiError = (error: unknown): string => {
  if (error instanceof ApiError) {
    return error.message;
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
};
