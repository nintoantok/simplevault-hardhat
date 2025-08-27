
const hre = require("hardhat");

async function main() {
  const addr = process.argv[2];
  if (!addr) {
    console.log("Usage: npx hardhat run scripts/balance.js --network sepolia <CONTRACT_ADDRESS>");
    process.exit(1);
  }
  const abi = [
    "function getBalance() view returns (uint256)",
    "function owner() view returns (address)"
  ];
  const provider = hre.ethers.provider;
  const vault = new hre.ethers.Contract(addr, abi, provider);

  const [balance, owner] = await Promise.all([
    vault.getBalance(),
    vault.owner()
  ]);

  console.log("Vault address:", addr);
  console.log("Owner:", owner);
  console.log("Balance (wei):", balance.toString());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
