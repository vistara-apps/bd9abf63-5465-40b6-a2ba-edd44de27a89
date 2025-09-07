'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { useX402Payment } from '@/lib/hooks/useX402Payment';
import { PaymentConfig } from '@/lib/x402-payment';
import { CreditCard, Wallet, CheckCircle, XCircle, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';

export function PaymentPanel() {
  const { address, isConnected } = useAccount();
  const {
    isInitialized,
    isProcessing,
    usdcBalance,
    lastPaymentResult,
    error,
    initializePayment,
    processPayment,
    refreshBalance,
    clearError,
    getTransactionStatus,
  } = useX402Payment();

  // Form state
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [description, setDescription] = useState('');
  const [txStatus, setTxStatus] = useState<{
    hash: string;
    status: 'pending' | 'confirmed' | 'failed';
    confirmations: number;
  } | null>(null);

  const handlePayment = async () => {
    if (!amount || !recipient) {
      return;
    }

    const config: PaymentConfig = {
      amount,
      currency: 'USDC',
      recipient,
      description: description || 'Liquidity Compass Payment',
    };

    const result = await processPayment(config);
    
    if (result.success && result.transactionHash) {
      setTxStatus({
        hash: result.transactionHash,
        status: 'pending',
        confirmations: result.confirmations || 0,
      });

      // Poll for transaction status
      pollTransactionStatus(result.transactionHash);
    }
  };

  const pollTransactionStatus = async (txHash: string) => {
    const maxAttempts = 30; // 5 minutes with 10s intervals
    let attempts = 0;

    const poll = async () => {
      try {
        const status = await getTransactionStatus(txHash);
        setTxStatus({
          hash: txHash,
          status: status.status,
          confirmations: status.confirmations,
        });

        if (status.status === 'confirmed' || status.status === 'failed' || attempts >= maxAttempts) {
          return;
        }

        attempts++;
        setTimeout(poll, 10000); // Poll every 10 seconds
      } catch (error) {
        console.error('Error polling transaction status:', error);
      }
    };

    poll();
  };

  const handleClearForm = () => {
    setAmount('');
    setRecipient('');
    setDescription('');
    setTxStatus(null);
    clearError();
  };

  const getStatusIcon = () => {
    if (!txStatus) return null;

    switch (txStatus.status) {
      case 'pending':
        return <RefreshCw className="h-5 w-5 text-yellow-500 animate-spin" />;
      case 'confirmed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />;
    }
  };

  const getStatusText = () => {
    if (!txStatus) return null;

    switch (txStatus.status) {
      case 'pending':
        return 'Transaction pending...';
      case 'confirmed':
        return `Transaction confirmed (${txStatus.confirmations} confirmations)`;
      case 'failed':
        return 'Transaction failed';
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <CreditCard className="h-6 w-6 text-primary" />
        <h3 className="text-xl font-semibold text-text-primary">
          X402 Payment Flow
        </h3>
      </div>

      {/* Connection Status */}
      <div className="mb-6 p-4 bg-bg-secondary rounded-lg">
        <div className="flex items-center gap-3 mb-2">
          <Wallet className="h-5 w-5 text-text-secondary" />
          <span className="font-medium text-text-primary">Wallet Status</span>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Connected:</span>
            <span className={isConnected ? 'text-green-500' : 'text-red-500'}>
              {isConnected ? 'Yes' : 'No'}
            </span>
          </div>
          
          {address && (
            <div className="flex justify-between">
              <span className="text-text-secondary">Address:</span>
              <span className="text-text-primary font-mono text-xs">
                {`${address.slice(0, 6)}...${address.slice(-4)}`}
              </span>
            </div>
          )}
          
          <div className="flex justify-between">
            <span className="text-text-secondary">X402 Initialized:</span>
            <span className={isInitialized ? 'text-green-500' : 'text-yellow-500'}>
              {isInitialized ? 'Yes' : 'No'}
            </span>
          </div>
          
          {usdcBalance !== null && (
            <div className="flex justify-between">
              <span className="text-text-secondary">USDC Balance:</span>
              <div className="flex items-center gap-2">
                <span className="text-text-primary font-medium">
                  {parseFloat(usdcBalance).toFixed(2)} USDC
                </span>
                <button
                  onClick={refreshBalance}
                  className="text-primary hover:text-primary/80 transition-colors"
                  title="Refresh balance"
                >
                  <RefreshCw className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <span className="text-red-500 font-medium">Error</span>
          </div>
          <p className="text-red-400 text-sm mt-1">{error}</p>
          <button
            onClick={clearError}
            className="text-red-400 hover:text-red-300 text-sm underline mt-2"
          >
            Clear error
          </button>
        </div>
      )}

      {/* Payment Form */}
      {!isConnected ? (
        <div className="text-center py-8">
          <p className="text-text-secondary mb-4">
            Please connect your wallet to use the payment feature
          </p>
        </div>
      ) : !isInitialized ? (
        <div className="text-center py-8">
          <p className="text-text-secondary mb-4">
            Initializing payment service...
          </p>
          <button
            onClick={initializePayment}
            className="btn-primary"
          >
            Initialize X402 Payment
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Amount (USDC)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Recipient Address
            </label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="0x..."
              className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary font-mono text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description (Optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Payment description"
              className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handlePayment}
              disabled={!amount || !recipient || isProcessing}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  Send Payment
                </>
              )}
            </button>

            <button
              onClick={handleClearForm}
              className="btn-outline"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Transaction Status */}
      {txStatus && (
        <div className="mt-6 p-4 bg-bg-secondary rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            {getStatusIcon()}
            <span className="font-medium text-text-primary">
              Transaction Status
            </span>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Status:</span>
              <span className="text-text-primary">{getStatusText()}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Hash:</span>
              <div className="flex items-center gap-2">
                <span className="text-text-primary font-mono text-xs">
                  {`${txStatus.hash.slice(0, 10)}...${txStatus.hash.slice(-8)}`}
                </span>
                <a
                  href={`https://basescan.org/tx/${txStatus.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors"
                  title="View on BaseScan"
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Last Payment Result */}
      {lastPaymentResult && (
        <div className="mt-6 p-4 bg-bg-secondary rounded-lg">
          <h4 className="font-medium text-text-primary mb-2">Last Payment Result</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Success:</span>
              <span className={lastPaymentResult.success ? 'text-green-500' : 'text-red-500'}>
                {lastPaymentResult.success ? 'Yes' : 'No'}
              </span>
            </div>
            
            {lastPaymentResult.transactionHash && (
              <div className="flex justify-between">
                <span className="text-text-secondary">Transaction:</span>
                <span className="text-text-primary font-mono text-xs">
                  {`${lastPaymentResult.transactionHash.slice(0, 10)}...${lastPaymentResult.transactionHash.slice(-8)}`}
                </span>
              </div>
            )}
            
            {lastPaymentResult.error && (
              <div>
                <span className="text-text-secondary">Error:</span>
                <p className="text-red-400 text-xs mt-1">{lastPaymentResult.error}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
