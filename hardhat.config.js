
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const { SEPOLIA_RPC_URL, PRIVATE_KEY, ETHERSCAN_API_KEY } = process.env;

module.exports = {
  solidity: "0.8.24",
  networks: {
    sepolia: {
      url: SEPOLIA_RPC_URL || "",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
  },
  etherscan: {
    apiKey: ETHERSCAN_API_KEY || "",
  },
};

task("balance", "Get SimpleVault balance")
  .addParam("address", "The contract address")
  .setAction(async (taskArgs, hre) => {
    const abi = [
      "function getBalance() view returns (uint256)",
      "function owner() view returns (address)"
    ];
    const vault = new hre.ethers.Contract(taskArgs.address, abi, hre.ethers.provider);

    const [balance, owner] = await Promise.all([
      vault.getBalance(),
      vault.owner()
    ]);

    console.log("Vault address:", taskArgs.address);
    console.log("Owner:", owner);
    console.log("Balance (wei):", balance.toString());
  });
