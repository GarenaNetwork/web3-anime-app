import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi';
import { useCallback } from 'react';

export const useWallet = () => {
  const { address, isConnected, isConnecting, chain } = useAccount();
  const { connect, connectors, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });

  const formatAddress = useCallback((addr: string | undefined) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  }, []);

  const connectWallet = useCallback((connectorIndex: number = 0) => {
    const connector = connectors[connectorIndex];
    if (connector) {
      connect({ connector });
    }
  }, [connect, connectors]);

  return {
    address,
    formattedAddress: formatAddress(address),
    isConnected,
    isConnecting: isConnecting || isPending,
    chain,
    balance,
    connectors,
    connect: connectWallet,
    disconnect,
    error,
  };
};
