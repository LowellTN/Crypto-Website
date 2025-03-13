const hre = require("hardhat");

async function main() {
    const MyContract = await hre.ethers.getContractFactory("DebuggingDuckNFT");
    const contract = await MyContract.deploy();
    await contract.waitForDeployment();
    const contractAddress = await contract.getAddress(); // Récupération correcte de l'adresse
    console.log("Contract deployed to:", contractAddress);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
