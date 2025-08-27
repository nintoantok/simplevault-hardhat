
const hre = require("hardhat");

async function main() {
  const Vault = await hre.ethers.getContractFactory("SimpleVault");
  const vault = await Vault.deploy();
  await vault.waitForDeployment();
  const addr = await vault.getAddress();
  console.log("✅ SimpleVault deployed to:", addr);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
