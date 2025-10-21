# DecentraFund

A decentralized crowdfunding platform built on Ethereum that allows anyone to create fundraising campaigns and receive donations in cryptocurrency.

## Project Structure

The project is organized as a monorepo with the following packages:

- **hardhat**: Smart contract development, testing, and deployment
- **nextjs**: Frontend web application for interacting with the smart contracts

## Features

- Create crowdfunding campaigns with title, description, target amount, and deadline
- Browse and view active campaigns
- Donate ETH to campaigns
- Track funding progress and campaign status
- View campaign details including donations and contributors
- Transparent on-chain transaction history

## Tech Stack

- **Blockchain**: Ethereum
- **Smart Contracts**: Solidity
- **Smart Contract Development**: Hardhat
- **Frontend**: Next.js, React
- **Blockchain Interaction**: ethers.js
- **Styling**: Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v14+ recommended)
- npm or yarn
- MetaMask browser extension

### Installation

1. Clone the repository

```bash
git clone https://github.com/bob412/decentra-fund.git
cd decentra-fund
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```
ETHERSCAN_API_KEY=your_etherscan_api_key
PRIVATE_KEY=your_wallet_private_key
ALCHEMY_API_KEY=your_alchemy_api_key
```

### Development

1. Start a local Ethereum node

```bash
npx hardhat node
```

2. Deploy the contract to the local network

```bash
cd packages/hardhat
npx hardhat run scripts/deploy.js --network localhost
```

3. Start the frontend application

```bash
cd ../nextjs
npm run dev
```

4. Open http://localhost:3000 in your browser

### Testing

Run the smart contract tests:

```bash
cd packages/hardhat
npx hardhat test
```

## Deployment

### Deploying to a Test Network (e.g., Sepolia)

```bash
cd packages/hardhat
npx hardhat run scripts/deploy.js --network sepolia
```

### Deploying to Mainnet

```bash
cd packages/hardhat
npx hardhat run scripts/deploy.js --network mainnet
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
