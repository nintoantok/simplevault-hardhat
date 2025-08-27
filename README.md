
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
npx hardhat verify --network sepolia <DEPLOYED_ADDRESS>
```

## Check Balance (helper script)
```bash
npx hardhat balance --address <CONTRACT_ADDRESS> --network sepolia
```

## The verified source code can be found at

https://sepolia.etherscan.io/address/0x03d6BE1e19ba45Bfc3D6098BaFC0FDE224da32e5#code

> ⚠️ **Security note:** This is a simple demo (owner-only withdrawals). Use a fresh test key and never commit `.env`.
