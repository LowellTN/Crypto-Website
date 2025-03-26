const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners(); 

    // Replace with your deployed contract address
    const contractAddress = "YOUR_CONTRACT_ADDRESS";  
    const nftContract = await ethers.getContractAt("DebuggingDuckNFT", contractAddress);

    console.log(`Minting NFT from address: ${deployer.address}`);

    const tx = await nftContract.createNFT();
    await tx.wait();

    console.log("NFT Minted Successfully!");
    console.log("Total NFTs minted:", await nftContract.tokenCounter());
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
