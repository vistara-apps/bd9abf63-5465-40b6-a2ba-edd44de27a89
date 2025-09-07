'use client';

import { useState, useCallback, useEffect } from 'react';
import { useWalletClient, useAccount } from 'wagmi';
import { x402PaymentService, PaymentConfig, PaymentResult } from '../x402-payment';

export interface UseX402PaymentReturn {
  // State
  isInitialized: boolean;
  isProcessing: boolean;
  usdcBalance: string | null;
  lastPaymentResult: PaymentResult | null;
  error: string | null;

  // Actions
  initializePayment: () => Promise<void>;
  processPayment: (config: PaymentConfig) => Promise<PaymentResult>;
  refreshBalance: () => Promise<void>;
  clearError: () => void;
  getTransactionStatus: (txHash: string) => Promise<{
    status: 'pending' | 'confirmed' | 'failed';
    confirmations: number;
    blockNumber?: number;
  }>;
}

export function useX402Payment(): UseX402PaymentReturn {
  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();

  // State
  const [isInitialized, setIsInitialized] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [usdcBalance, setUsdcBalance] = useState<string | null>(null);
  const [lastPaymentResult, setLastPaymentResult] = useState<PaymentResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Initialize payment service
  const initializePayment = useCallback(async () => {
    if (!walletClient || !isConnected) {
      setError('Wallet not connected');
      return;
    }

    try {
      setError(null);
      await x402PaymentService.initialize(walletClient);
      setIsInitialized(true);
      
      // Fetch initial USDC balance
      if (address) {
        await refreshBalance();
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to initialize payment service';
      setError(errorMessage);
      setIsInitialized(false);
    }
  }, [walletClient, isConnected, address]);

  // Process payment
  const processPayment = useCallback(async (config: PaymentConfig): Promise<PaymentResult> => {
    if (!isInitialized) {
      const result: PaymentResult = {
        success: false,
        error: 'Payment service not initialized',
      };
      setLastPaymentResult(result);
      return result;
    }

    try {
      setIsProcessing(true);
      setError(null);

      const result = await x402PaymentService.processPayment(config);
      setLastPaymentResult(result);

      if (result.success) {
        // Refresh balance after successful payment
        await refreshBalance();
      } else {
        setError(result.error || 'Payment failed');
      }

      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment processing failed';
      const result: PaymentResult = {
        success: false,
        error: errorMessage,
      };
      setLastPaymentResult(result);
      setError(errorMessage);
      return result;
    } finally {
      setIsProcessing(false);
    }
  }, [isInitialized]);

  // Refresh USDC balance
  const refreshBalance = useCallback(async () => {
    if (!address || !isInitialized) {
      return;
    }

    try {
      const balance = await x402PaymentService.getUSDCBalance(address);
      setUsdcBalance(balance);
    } catch (err) {
      console.error('Failed to fetch USDC balance:', err);
      // Don't set error state for balance fetch failures
    }
  }, [address, isInitialized]);

  // Get transaction status
  const getTransactionStatus = useCallback(async (txHash: string) => {
    if (!isInitialized) {
      throw new Error('Payment service not initialized');
    }

    return await x402PaymentService.getTransactionStatus(txHash);
  }, [isInitialized]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Auto-initialize when wallet connects
  useEffect(() => {
    if (walletClient && isConnected && !isInitialized) {
      initializePayment();
    }
  }, [walletClient, isConnected, isInitialized, initializePayment]);

  // Reset state when wallet disconnects
  useEffect(() => {
    if (!isConnected) {
      setIsInitialized(false);
      setUsdcBalance(null);
      setLastPaymentResult(null);
      setError(null);
    }
  }, [isConnected]);

  return {
    // State
    isInitialized,
    isProcessing,
    usdcBalance,
    lastPaymentResult,
    error,

    // Actions
    initializePayment,
    processPayment,
    refreshBalance,
    clearError,
    getTransactionStatus,
  };
}
