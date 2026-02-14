# Web3Verify - X Layer dApp

Transparent, immutable website insights powered by X Layer blockchain.

## Features

- **Decentralized Website Stat Tracking**: Record and verify website metrics on-chain
- **Content Archiving**: Create immutable snapshots of website content using IPFS
- **Vulnerability Bounties**: Community-driven security assessments with OKB rewards
- **Expert Review Network**: Token-gated access to domain experts

## Tech Stack

- Next.js 15 with App Router
- React 19
- Wagmi v2 for wallet integration
- Viem for blockchain interactions
- Tailwind CSS for styling
- X Layer (Chain ID: 196)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## X Layer Network

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB
- **Explorer**: https://www.okx.com/explorer/xlayer

## Wallet Connection

Connect using:
- OKX Wallet (recommended)
- WalletConnect compatible wallets

## Smart Contract Integration

This is a frontend-only demo. To make it production-ready:

1. Deploy smart contracts to X Layer
2. Update contract addresses in components
3. Add proper ABIs
4. Configure environment variables

## Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_WC_PROJECT_ID=your_walletconnect_project_id
```

## License

MIT
