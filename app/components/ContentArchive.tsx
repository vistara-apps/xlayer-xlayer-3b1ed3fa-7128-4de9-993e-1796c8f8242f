'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { DocumentDuplicateIcon, CloudArrowUpIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface Archive {
  id: string;
  timestamp: number;
  ipfsHash: string;
  size: string;
  status: 'archived' | 'processing';
}

export function ContentArchive() {
  const { isConnected } = useAccount();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const mockArchives: Archive[] = [
    {
      id: '1',
      timestamp: Date.now() - 86400000,
      ipfsHash: 'QmX7Y8Z9...',
      size: '2.4 MB',
      status: 'archived'
    },
    {
      id: '2',
      timestamp: Date.now() - 172800000,
      ipfsHash: 'QmA1B2C3...',
      size: '1.8 MB',
      status: 'archived'
    }
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
      setSelectedFile(null);
      alert('Content archived successfully!');
    }, 2000);
  };

  if (!isConnected) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 text-center">
        <DocumentDuplicateIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h2>
        <p className="text-gray-400">Please connect your wallet to archive content</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
        <div className="flex items-center space-x-3 mb-6">
          <DocumentDuplicateIcon className="h-8 w-8 text-blue-500" />
          <h2 className="text-2xl font-bold text-white">Content Archive</h2>
        </div>

        <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
          <CloudArrowUpIcon className="h-12 w-12 text-gray-500 mx-auto mb-4" />
          <p className="text-white font-medium mb-2">Upload Content Snapshot</p>
          <p className="text-sm text-gray-400 mb-4">
            HTML, JSON, or ZIP files up to 10MB
          </p>
          <input
            type="file"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
            accept=".html,.json,.zip"
          />
          <label
            htmlFor="file-upload"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg cursor-pointer transition-colors"
          >
            Choose File
          </label>
          {selectedFile && (
            <div className="mt-4 bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-white font-medium">{selectedFile.name}</p>
              <p className="text-sm text-gray-400 mt-1">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <button
                onClick={handleUpload}
                disabled={isUploading}
                className="mt-4 bg-green-500 hover:bg-green-600 disabled:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                {isUploading ? 'Uploading...' : 'Archive to IPFS'}
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
          <p className="text-blue-500 text-sm">
            <strong>Note:</strong> Content is stored on IPFS with only the hash recorded on X Layer blockchain for immutability and cost efficiency.
          </p>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
        <h3 className="text-xl font-semibold text-white mb-4">Archive History</h3>
        <div className="space-y-3">
          {mockArchives.map((archive) => (
            <div
              key={archive.id}
              className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-blue-500 bg-opacity-10 rounded-lg flex items-center justify-center">
                    <DocumentDuplicateIcon className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium font-mono">{archive.ipfsHash}</p>
                    <p className="text-sm text-gray-400 mt-1">
                      {new Date(archive.timestamp).toLocaleString()} • {archive.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircleIcon className="h-6 w-6 text-green-500" />
                  <a
                    href={`https://ipfs.io/ipfs/${archive.ipfsHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-400 text-sm"
                  >
                    View →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
