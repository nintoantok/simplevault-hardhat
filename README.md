
# SimpleVault — Hardhat + Sepolia

A minimal Hardhat project to deploy a simple ETH vault contract to the **Sepolia** testnet and verify it on Etherscan.

## Prereqs
- Node.js 18+
- An RPC endpoint for Sepolia (Infura/Alchemy/etc.)
- A test wallet **PRIVATE_KEY** funded with a little Sepolia ETH
- An Etherscan API key

## Setup
```bash
npm install
cp .env.sample .env
# Edit .env with your SEPOLIA_RPC_URL, PRIVATE_KEY, ETHERSCAN_API_KEY
```

## Compile
```bash
npm run compile
```

## Deploy (Sepolia)
```bash
npm run deploy:sepolia
# Output will print the deployed address
```

## Verify (Etherscan)
Wait ~30 seconds for indexing, then:
```bash
npm run verify:sepolia <DEPLOYED_ADDRESS>
```

## Check Balance (helper script)
```bash
npm run balance:sepolia <CONTRACT_ADDRESS>
```

> ⚠️ **Security note:** This is a simple demo (owner-only withdrawals). Use a fresh test key and never commit `.env`.
