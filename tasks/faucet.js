const fs = require("fs");
const path = require("path");

// This file is only here to make interacting with the Dapp easier,
// feel free to ignore it if you don't need it.

task("faucet", "Mints an NFT and sends 1 ETH to an address")
  .addParam("to", "The address to receive the NFT and ETH")
  .setAction(async (taskArgs, hre) => {
    const [sender] = await hre.ethers.getSigners();

    // Dynamically read the contract address
    const addressPath = path.join(
      __dirname,
      "../frontend/public/deployedAddress.json"
    );
    const { address } = JSON.parse(fs.readFileSync(addressPath, "utf8"));

    // Mint NFT (must be called by the owner, so use sender)
    const nft = await hre.ethers.getContractAt("DebuggingDuckNFT", address);
    const tx = await nft.createNFT();
    await tx.wait();
    console.log(`Minted NFT to ${await sender.getAddress()}`);

    // Send 1 ETH
    const tx2 = await sender.sendTransaction({
      to: taskArgs.to,
      value: hre.ethers.parseEther("1.0"),
    });
    await tx2.wait();
    console.log(`Sent 1 ETH to ${taskArgs.to}`);
  });
