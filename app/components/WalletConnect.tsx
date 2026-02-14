'use client';

import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { WalletIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { useEffect } from 'react';

export function WalletConnect() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  useEffect(() => {
    if (isConnected && chain?.id !== 196) {
      switchChain?.({ chainId: 196 });
    }
  }, [isConnected, chain, switchChain]);

  if (isConnected && address) {
    return (
      <div className="flex items-center space-x-4">
        <div className="bg-gray-800 rounded-lg px-4 py-2 border border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 bg-green-500 rounded-full"></div>
            <span className="text-white text-sm font-medium">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
          </div>
          {chain && (
            <p className="text-xs text-gray-400 mt-1">
              {chain.id === 196 ? 'X Layer' : `Chain ${chain.id}`}
            </p>
          )}
        </div>
        <button
          onClick={() => disconnect()}
          className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
          <span className="text-sm font-medium">Disconnect</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3">
      {connectors.map((connector) => (
        <button
          key={connector.id}
          onClick={() => connect({ connector })}
          className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors shadow-lg"
        >
          <WalletIcon className="h-5 w-5" />
          <span className="text-sm font-medium">Connect Wallet</span>
        </button>
      ))}
    </div>
  );
}
