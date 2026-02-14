'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { ChartBarIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface StatRecord {
  id: string;
  timestamp: number;
  metricType: 'Uptime' | 'Traffic' | 'SEO';
  dataHash: string;
  status: 'verified' | 'pending';
}

export function StatTracking() {
  const { isConnected } = useAccount();
  const [selectedWebsite, setSelectedWebsite] = useState('');
  
  // Mock data
  const mockStats: StatRecord[] = [
    {
      id: '1',
      timestamp: Date.now() - 3600000,
      metricType: 'Uptime',
      dataHash: '0x1234...5678',
      status: 'verified'
    },
    {
      id: '2',
      timestamp: Date.now() - 7200000,
      metricType: 'Traffic',
      dataHash: '0xabcd...ef01',
      status: 'verified'
    },
    {
      id: '3',
      timestamp: Date.now() - 10800000,
      metricType: 'SEO',
      dataHash: '0x9876...5432',
      status: 'pending'
    }
  ];

  if (!isConnected) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 text-center">
        <ChartBarIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h2>
        <p className="text-gray-400">Please connect your wallet to view statistics</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
        <div className="flex items-center space-x-3 mb-6">
          <ChartBarIcon className="h-8 w-8 text-blue-500" />
          <h2 className="text-2xl font-bold text-white">Website Statistics</h2>
        </div>

        <div className="mb-6">
          <label htmlFor="website-select" className="block text-sm font-medium text-gray-300 mb-2">
            Select Website
          </label>
          <select
            id="website-select"
            value={selectedWebsite}
            onChange={(e) => setSelectedWebsite(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Choose a website...</option>
            <option value="example1">example.com</option>
            <option value="example2">mysite.io</option>
          </select>
        </div>

        {selectedWebsite && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-gray-400 text-sm mb-1">Uptime</p>
              <p className="text-2xl font-bold text-green-500">99.9%</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-gray-400 text-sm mb-1">Total Records</p>
              <p className="text-2xl font-bold text-blue-500">1,247</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-gray-400 text-sm mb-1">Last Update</p>
              <p className="text-2xl font-bold text-white">1h ago</p>
            </div>
          </div>
        )}
      </div>

      {selectedWebsite && (
        <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Records</h3>
          <div className="space-y-3">
            {mockStats.map((stat) => (
              <div
                key={stat.id}
                className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                      stat.metricType === 'Uptime' ? 'bg-green-500 bg-opacity-10' :
                      stat.metricType === 'Traffic' ? 'bg-blue-500 bg-opacity-10' :
                      'bg-red-500 bg-opacity-10'
                    }`}>
                      <ChartBarIcon className={`h-5 w-5 ${
                        stat.metricType === 'Uptime' ? 'text-green-500' :
                        stat.metricType === 'Traffic' ? 'text-blue-500' :
                        'text-red-500'
                      }`} />
                    </div>
                    <div>
                      <p className="text-white font-medium">{stat.metricType} Check</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <ClockIcon className="h-4 w-4 text-gray-500" />
                        <p className="text-sm text-gray-400">
                          {new Date(stat.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Data Hash</p>
                      <p className="text-sm text-gray-300 font-mono">{stat.dataHash}</p>
                    </div>
                    {stat.status === 'verified' ? (
                      <CheckCircleIcon className="h-6 w-6 text-green-500" />
                    ) : (
                      <div className="h-6 w-6 border-2 border-gray-600 rounded-full animate-pulse"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
