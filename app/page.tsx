'use client';

import { useState } from 'react';
import { WalletConnect } from './components/WalletConnect';
import { WebsiteRegistration } from './components/WebsiteRegistration';
import { BountyList } from './components/BountyList';
import { StatTracking } from './components/StatTracking';
import { ContentArchive } from './components/ContentArchive';
import { GlobeAltIcon, ShieldCheckIcon, DocumentDuplicateIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'register' | 'stats' | 'archive' | 'bounties'>('register');

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShieldCheckIcon className="h-8 w-8 text-blue-500" />
              <div>
                <h1 className="text-2xl font-bold text-white">Web3Verify</h1>
                <p className="text-sm text-gray-400">Powered by X Layer</p>
              </div>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('register')}
              className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'register'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              <GlobeAltIcon className="h-5 w-5" />
              <span className="font-medium">Register Website</span>
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'stats'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              <ShieldCheckIcon className="h-5 w-5" />
              <span className="font-medium">Stat Tracking</span>
            </button>
            <button
              onClick={() => setActiveTab('archive')}
              className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'archive'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              <DocumentDuplicateIcon className="h-5 w-5" />
              <span className="font-medium">Content Archive</span>
            </button>
            <button
              onClick={() => setActiveTab('bounties')}
              className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'bounties'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              <CurrencyDollarIcon className="h-5 w-5" />
              <span className="font-medium">Bounties</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'register' && <WebsiteRegistration />}
        {activeTab === 'stats' && <StatTracking />}
        {activeTab === 'archive' && <ContentArchive />}
        {activeTab === 'bounties' && <BountyList />}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-4">About Web3Verify</h3>
              <p className="text-gray-400 text-sm">
                Transparent, immutable website insights powered by X Layer blockchain technology.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">X Layer Network</h3>
              <div className="space-y-2 text-sm">
                <p className="text-gray-400">Chain ID: 196</p>
                <p className="text-gray-400">Gas Token: OKB</p>
                <p className="text-gray-400">TPS: 5,000+</p>
              </div>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Resources</h3>
              <div className="space-y-2">
                <a
                  href="https://www.okx.com/explorer/xlayer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-blue-500 hover:text-blue-400 text-sm"
                >
                  Block Explorer
                </a>
                <a
                  href="https://docs.xlayer.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-blue-500 hover:text-blue-400 text-sm"
                >
                  Documentation
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Web3Verify. Built on X Layer.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
