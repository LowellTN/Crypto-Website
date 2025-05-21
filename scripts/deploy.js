const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
    const MyContract = await hre.ethers.getContractFactory("DebuggingDuckNFT");
    const contract = await MyContract.deploy();
    await contract.waitForDeployment();
    const contractAddress = await contract.getAddress();

    console.log("Contract deployed to:", contractAddress);

    // Save the contract address to a JSON file in the frontend/src directory
    const deployedAddressPath = path.join(__dirname, "../frontend/public/deployedAddress.json");
    fs.writeFileSync(
        deployedAddressPath,
        JSON.stringify({ address: contractAddress }, null, 2)
    );

    console.log(`Contract address saved to ${deployedAddressPath}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });