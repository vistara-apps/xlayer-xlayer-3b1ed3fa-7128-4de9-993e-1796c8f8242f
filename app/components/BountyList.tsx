'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { CurrencyDollarIcon, ShieldCheckIcon, ClockIcon } from '@heroicons/react/24/outline';

interface Bounty {
  id: string;
  websiteUrl: string;
  title: string;
  description: string;
  reward: string;
  status: 'open' | 'claimed' | 'verified';
  submissions: number;
  deadline: number;
}

export function BountyList() {
  const { isConnected } = useAccount();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBounty, setSelectedBounty] = useState<string | null>(null);

  const mockBounties: Bounty[] = [
    {
      id: '1',
      websiteUrl: 'example.com',
      title: 'Security Vulnerability Assessment',
      description: 'Identify and report any security vulnerabilities in the website infrastructure',
      reward: '0.5 OKB',
      status: 'open',
      submissions: 3,
      deadline: Date.now() + 604800000
    },
    {
      id: '2',
      websiteUrl: 'mysite.io',
      title: 'SEO Optimization Review',
      description: 'Comprehensive SEO audit and recommendations for improvement',
      reward: '0.3 OKB',
      status: 'open',
      submissions: 1,
      deadline: Date.now() + 432000000
    },
    {
      id: '3',
      websiteUrl: 'demo.app',
      title: 'Performance Bottleneck Analysis',
      description: 'Identify performance issues and suggest optimization strategies',
      reward: '0.4 OKB',
      status: 'claimed',
      submissions: 5,
      deadline: Date.now() + 259200000
    }
  ];

  if (!isConnected) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 text-center">
        <CurrencyDollarIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h2>
        <p className="text-gray-400">Please connect your wallet to view and create bounties</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <CurrencyDollarIcon className="h-8 w-8 text-blue-500" />
            <h2 className="text-2xl font-bold text-white">Vulnerability Bounties</h2>
          </div>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors shadow-lg"
          >
            {showCreateForm ? 'Cancel' : 'Create Bounty'}
          </button>
        </div>

        {showCreateForm && (
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Create New Bounty</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Bounty Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Security Audit"
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe what you're looking for..."
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Reward (OKB)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.5"
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Deadline (days)
                  </label>
                  <input
                    type="number"
                    placeholder="7"
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Create Bounty
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Active Bounties</p>
            <p className="text-2xl font-bold text-blue-500">12</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Total Rewards</p>
            <p className="text-2xl font-bold text-green-500">8.4 OKB</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Contributors</p>
            <p className="text-2xl font-bold text-white">47</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {mockBounties.map((bounty) => (
          <div
            key={bounty.id}
            className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-blue-500 transition-colors cursor-pointer"
            onClick={() => setSelectedBounty(bounty.id === selectedBounty ? null : bounty.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{bounty.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    bounty.status === 'open' ? 'bg-green-500 bg-opacity-10 text-green-500' :
                    bounty.status === 'claimed' ? 'bg-blue-500 bg-opacity-10 text-blue-500' :
                    'bg-gray-700 text-gray-400'
                  }`}>
                    {bounty.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-3">{bounty.description}</p>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <ShieldCheckIcon className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-400">{bounty.websiteUrl}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ClockIcon className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-400">
                      {Math.ceil((bounty.deadline - Date.now()) / 86400000)} days left
                    </span>
                  </div>
                  <div className="text-gray-400">
                    {bounty.submissions} submission{bounty.submissions !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
              <div className="text-right ml-6">
                <div className="bg-blue-500 bg-opacity-10 rounded-lg px-4 py-2 border border-blue-500">
                  <p className="text-xs text-blue-400 mb-1">Reward</p>
                  <p className="text-xl font-bold text-blue-500">{bounty.reward}</p>
                </div>
              </div>
            </div>

            {selectedBounty === bounty.id && (
              <div className="mt-6 pt-6 border-t border-gray-800">
                <div className="flex space-x-3">
                  <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors">
                    Submit Finding
                  </button>
                  <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
