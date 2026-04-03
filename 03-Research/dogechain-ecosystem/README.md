# Dogechain Ecosystem

Dogechain is an EVM-compatible blockchain that brings NFTs, Games, and DeFi to Dogecoin. It enables users to wrap their DOGE to wDOGE and use various DeFi applications including OmniSwap for token swaps.

## Table of Contents

- [Project Overview](#project-overview)
- [Tokens](#tokens)
- [OmniSwap](#omnislip)
- [Block Explorer](#block-explorer)
- [Social Links](#social-links)
- [Contributing](#contributing)

## Project Overview

Dogechain is a blockchain ecosystem built on Dogecoin that expands the utility of DOGE into the world of decentralized finance. It provides an EVM-compatible layer that supports:

- **NFTs**: Create and trade digital collectibles
- **Gaming**: Play-to-earn and blockchain-integrated games
- **DeFi**: Decentralized exchanges, lending, and more

### Network Information

| Property | Value |
|----------|-------|
| Network Name | Dogechain |
| Chain ID | 2000 |
| RPC URL | https://rpc.dogechain.dog |
| Block Explorer | https://explorer.dogechain.dog |
| Gas Tracker | ~250 Gwei |
| Average Block Time | ~2 seconds |

## Tokens

### wDOGE (Wrapped Dogecoin)

wDOGE is the wrapped version of DOGE on the Dogechain network. It allows Dogecoin holders to access DeFi applications on Dogechain.

**Contract Address:** `0xB7f8c0B2D7aFc8b22aB5829B4D3C1e02b50F9F9F` (Verify on explorer)

**Features:**
- 1:1 parity with DOGE
- ERC-20 compatible
- Used for DeFi interactions

**How to Wrap DOGE:**

1. Visit the Dogechain Bridge at https://dogechain.dog/bridge
2. Connect your wallet
3. Select "Wrap DOGE"
4. Enter the amount to wrap
5. Confirm the transaction
6. Receive wDOGE in your wallet

### OMNOM (OMNOM Token)

OMNOM is the governance and utility token of the Dogechain ecosystem.

**Contract Address:** `0x069EC95C820cE5b20EE1F522A1b23f565B8B9d30` (Verify on explorer)

**Tokenomics:**
- Total Supply: 1,000,000,000 OMNOM
- Use cases: Governance, staking, fee discounts

**Where to Use OMNOM:**
- OmniSwap fee discounts
- Governance voting
- Staking rewards
- NFT marketplace purchases

## OmniSwap

OmniSwap is the decentralized exchange (DEX) on Dogechain, powered by the OmniPool liquidity system.

### How to Use OmniSwap

1. **Access OmniSwap**
   - Visit: https://dogechain.dog/omnipool
   - Or navigate through https://dogechain.dog - Ecosystem - OmniSwap

2. **Connect Your Wallet**
   - Click "Connect Wallet"
   - Select your wallet provider (MetaMask, WalletConnect, etc.)
   - Approve the connection

3. **Swap Tokens**
   - Select the token you want to swap FROM
   - Select the token you want to swap TO
   - Enter the amount
   - Review the exchange rate and fees
   - Click "Swap" and confirm in your wallet

4. **Add Liquidity (Optional)**
   - Click on "Pool" or "Liquidity"
   - Select the token pair
   - Add liquidity to earn trading fees

### OmniSwap Features

- **Low Fees**: Reduced fees when paying with OMNOM token
- **Fast Confirmation**: ~2 second block time
- **EVM Compatible**: Works with all Ethereum-compatible wallets
- **Deep Liquidity**: Powered by OmniPool liquidity system

### OmniPool

OmniPool is the liquidity backbone of OmniSwap, providing deep liquidity for all trading pairs on Dogechain.

## Block Explorer

**Official Explorer:** https://explorer.dogechain.dog

Features:
- View transactions and blocks
- Check token balances
- Monitor gas prices
- Access RPC and GraphQL APIs
- Track contract interactions

**API Endpoints:**

| Service | Endpoint |
|---------|----------|
| RPC | https://rpc.dogechain.dog |
| GraphQL | https://graphql.dogechain.dog/v1/graphql |
| Eth RPC | https://rpc.dogechain.dog/eth |

## Social Links

| Platform | Link |
|----------|------|
| Website | https://dogechain.dog |
| Explorer | https://explorer.dogechain.dog |
| Documentation | https://docs.dogechain.dog |
| Twitter/X | https://twitter.com/DogechainDAO |
| Discord | https://discord.gg/dogechain |
| Telegram | https://t.me/dogechain |
| GitHub | https://github.com/dogechain-labs |

## Contributing

We welcome contributions from the community! Here's how you can contribute:

### Getting Started

1. **Fork the Repository**
   ```bash
   git clone https://github.com/dogechain-labs/dogechain-dashboard
   cd dogechain-dashboard
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

### Development Setup

```bash
# Copy environment variables
cp .env.example .env

# Edit .env with your values
# VITE_WALLETCONNECT_PROJECT_ID=your_project_id

# Start development server
npm run dev

# Run type checking
npm run type-check

# Run linter
npm run lint

# Run tests
npm test
```

### Commit Guidelines

- Use clear, descriptive commit messages
- Follow conventional commit format: `type(scope): description`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

### Pull Request Process

1. Ensure all tests pass and linter shows no errors
2. Update documentation if needed
3. Request review from maintainers
4. Address feedback promptly
5. Squash commits before merging

### Code of Conduct

- Be respectful and inclusive
- Follow the project's coding standards
- Report issues constructively
- Help others learn and grow

### Ways to Contribute

- **Bug Reports**: Open an issue with detailed reproduction steps
- **Feature Requests**: Submit a proposal for new features
- **Documentation**: Improve or translate documentation
- **Code**: Submit pull requests for fixes or features
- **Testing**: Help test new features and report bugs
- **Community**: Participate in discussions and help newcomers

## Resources

- [Official Documentation](https://docs.dogechain.dog)
- [Block Explorer](https://explorer.dogechain.dog)
- [Developer APIs](https://explorer.dogechain.dog/api-docs)
- [Brand Assets](./brand-assets/)

---

**Disclaimer:** This project is provided "as is" without warranty. Always verify contract addresses on the official block explorer before making any transactions. Cryptocurrency investments and DeFi participation carry inherent risks.
