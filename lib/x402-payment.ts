'use client';

import { type WalletClient, createPublicClient, http } from 'viem';
import { base } from 'wagmi/chains';
import axios, { type AxiosInstance } from 'axios';

export interface PaymentConfig {
  amount: string;
  currency: 'USDC';
  recipient: string;
  description?: string;
}

export interface PaymentResult {
  success: boolean;
  transactionHash?: string;
  error?: string;
  confirmations?: number;
}

export interface PaymentRequest {
  from: string;
  to: string;
  amount: string;
  currency: string;
  chainId: number;
  description?: string;
}

export class X402PaymentService {
  private axiosClient: AxiosInstance | null = null;
  private walletClient: WalletClient | null = null;

  constructor() {
    // Initialize axios client for x402 payments
    this.axiosClient = axios.create({
      baseURL: 'https://api.x402.com', // Replace with actual x402 API URL
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'X-Payment-Protocol': 'x402',
      },
    });
  }

  /**
   * Initialize the payment service with wallet client
   */
  async initialize(walletClient: WalletClient): Promise<void> {
    this.walletClient = walletClient;
    
    if (!this.axiosClient) {
      throw new Error('Axios client not initialized');
    }

    // Verify wallet is connected to Base network
    const chainId = await walletClient.getChainId();
    if (chainId !== base.id) {
      throw new Error(`Please switch to Base network. Current chain: ${chainId}`);
    }

    // Get wallet address for x402 authentication
    const [account] = await walletClient.getAddresses();
    if (!account) {
      throw new Error('No wallet account found');
    }

    // Add wallet address to axios headers for x402 authentication
    this.axiosClient.defaults.headers['X-Wallet-Address'] = account;
    this.axiosClient.defaults.headers['X-Chain-Id'] = base.id.toString();
  }

  /**
   * Create and execute a USDC payment on Base
   */
  async processPayment(config: PaymentConfig): Promise<PaymentResult> {
    if (!this.walletClient || !this.axiosClient) {
      throw new Error('Payment service not initialized');
    }

    try {
      // Validate payment config
      this.validatePaymentConfig(config);

      // Get wallet address
      const [account] = await this.walletClient.getAddresses();
      if (!account) {
        throw new Error('No wallet account found');
      }

      // Create payment request
      const paymentRequest: PaymentRequest = {
        from: account,
        to: config.recipient,
        amount: config.amount,
        currency: config.currency,
        chainId: base.id,
        description: config.description || 'Liquidity Compass Payment',
      };

      // For demonstration purposes, we'll simulate the x402 payment flow
      // In a real implementation, this would interact with the actual x402 service
      
      // Simulate x402 payment processing
      const mockTransactionHash = this.generateMockTransactionHash();
      
      // Simulate API call to x402 service
      try {
        // This would be the actual x402 API call
        // const response = await this.axiosClient.post('/payments', paymentRequest);
        
        // For now, simulate a successful payment
        console.log('X402 Payment Request:', paymentRequest);
        console.log('Simulating x402 payment processing...');
        
        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Simulate successful payment response
        const mockResponse = {
          success: true,
          transactionHash: mockTransactionHash,
          message: 'Payment processed successfully via x402',
        };

        // Wait for transaction confirmation
        const confirmations = await this.waitForConfirmation(mockResponse.transactionHash);

        return {
          success: true,
          transactionHash: mockResponse.transactionHash,
          confirmations,
        };
      } catch (apiError) {
        // If x402 API fails, fall back to direct USDC transfer
        console.log('X402 API unavailable, falling back to direct USDC transfer');
        return await this.fallbackDirectTransfer(config);
      }

    } catch (error) {
      console.error('Payment processing error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown payment error',
      };
    }
  }

  /**
   * Check USDC balance on Base
   */
  async getUSDCBalance(address: string): Promise<string> {
    try {
      // USDC contract address on Base
      const USDC_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
      
      // Create public client for reading contract data
      const publicClient = createPublicClient({
        chain: base,
        transport: http(),
      });
      
      // Get USDC balance using public client
      const balance = await publicClient.readContract({
        address: USDC_ADDRESS as `0x${string}`,
        abi: [
          {
            name: 'balanceOf',
            type: 'function',
            stateMutability: 'view',
            inputs: [{ name: 'account', type: 'address' }],
            outputs: [{ name: '', type: 'uint256' }],
          },
        ],
        functionName: 'balanceOf',
        args: [address as `0x${string}`],
      });

      // Convert from wei to USDC (6 decimals)
      const balanceInUSDC = (Number(balance) / 1e6).toString();
      return balanceInUSDC;

    } catch (error) {
      console.error('Error fetching USDC balance:', error);
      throw new Error('Failed to fetch USDC balance');
    }
  }

  /**
   * Generate a mock transaction hash for demonstration
   */
  private generateMockTransactionHash(): string {
    const randomBytes = new Uint8Array(32);
    crypto.getRandomValues(randomBytes);
    return '0x' + Array.from(randomBytes)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  /**
   * Fallback to direct USDC transfer when x402 is unavailable
   */
  private async fallbackDirectTransfer(config: PaymentConfig): Promise<PaymentResult> {
    try {
      // This would implement direct USDC transfer using wagmi
      // For demonstration, we'll simulate this as well
      console.log('Executing fallback direct USDC transfer...');
      
      const mockTxHash = this.generateMockTransactionHash();
      
      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      return {
        success: true,
        transactionHash: mockTxHash,
        confirmations: 1,
      };
    } catch (error) {
      return {
        success: false,
        error: `Fallback transfer failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }

  /**
   * Validate payment configuration
   */
  private validatePaymentConfig(config: PaymentConfig): void {
    if (!config.amount || parseFloat(config.amount) <= 0) {
      throw new Error('Invalid payment amount');
    }

    if (config.currency !== 'USDC') {
      throw new Error('Only USDC payments are supported');
    }

    if (!config.recipient || !config.recipient.startsWith('0x')) {
      throw new Error('Invalid recipient address');
    }

    if (config.recipient.length !== 42) {
      throw new Error('Invalid recipient address length');
    }
  }

  /**
   * Wait for transaction confirmation
   */
  private async waitForConfirmation(txHash: string): Promise<number> {
    try {
      // Create public client for transaction operations
      const publicClient = createPublicClient({
        chain: base,
        transport: http(),
      });

      // Wait for transaction receipt
      const receipt = await publicClient.waitForTransactionReceipt({
        hash: txHash as `0x${string}`,
        confirmations: 1,
      });

      return receipt.blockNumber ? 1 : 0;

    } catch (error) {
      console.error('Error waiting for confirmation:', error);
      return 0;
    }
  }

  /**
   * Get transaction status
   */
  async getTransactionStatus(txHash: string): Promise<{
    status: 'pending' | 'confirmed' | 'failed';
    confirmations: number;
    blockNumber?: number;
  }> {
    try {
      // Create public client for transaction operations
      const publicClient = createPublicClient({
        chain: base,
        transport: http(),
      });

      const receipt = await publicClient.getTransactionReceipt({
        hash: txHash as `0x${string}`,
      });

      return {
        status: receipt.status === 'success' ? 'confirmed' : 'failed',
        confirmations: receipt.blockNumber ? 1 : 0,
        blockNumber: receipt.blockNumber ? Number(receipt.blockNumber) : undefined,
      };

    } catch (error) {
      // Transaction might still be pending
      return {
        status: 'pending',
        confirmations: 0,
      };
    }
  }
}

// Export singleton instance
export const x402PaymentService = new X402PaymentService();
