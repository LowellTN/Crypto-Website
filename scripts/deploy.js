const hre = require("hardhat");
const { ethers } = require("hardhat");

async function main() {
    const [owner, buyer] = await hre.ethers.getSigners();

    // Deploy the contract
    const MyContract = await hre.ethers.getContractFactory("DebuggingDuckNFT");
    const contract = await MyContract.deploy();
    await contract.waitForDeployment();
    const contractAddress = await contract.getAddress();
    console.log("Contract deployed to:", contractAddress);

    // Mint a new NFT
    const tokenURI = "https://example.com/token/1";
    const mintTx = await contract.createNFT();
    await mintTx.wait();
    console.log("NFT minted to owner");

    // Approve the contract to manage the NFT
    const tokenId = 0; // Assuming this is the first token minted
    const approveTx = await contract.approveContract(contractAddress, tokenId);
    await approveTx.wait();
    console.log("Contract approved to manage the NFT");

    // List the NFT for sale
    const price = 1; // 1 ETH
    const listTx = await contract.listForSale(tokenId, price);
    await listTx.wait();
    console.log("NFT listed for sale");

    // Buy the NFT
    const buyTx = await contract.connect(buyer).buyToken(tokenId, { value: price });
    await buyTx.wait();
    console.log("NFT bought by buyer");

    // Verify the new owner
    const newOwner = await contract.ownerOf(tokenId);
    console.log("New owner of the NFT:", newOwner);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
