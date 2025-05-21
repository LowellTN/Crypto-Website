import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ABI } from "./contractConfig";
import { ConnectWallet } from "./components/ConnectWallet";
import { WaitingForTransactionMessage } from "./components/WaitingForTransactionMessage";
import { Transfer } from "./components/Transfer";
import { TransactionErrorMessage } from "./components/TransactionErrorMessage";
import { NoWalletDetected } from "./components/NoWalletDetected";
import { NoTokensMessage } from "./components/NoTokensMessage";
import { NetworkErrorMessage } from "./components/NetworkErrorMessage";
import { Loading } from "./components/Loading";

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);
  const [txHash, setTxHash] = useState(null);
  const [networkError, setNetworkError] = useState(null);
  const [contractAddress, setContractAddress] = useState(null);
  const [balance, setBalance] = useState(null);
  const [transactionError, setTransactionError] = useState(null);

  // Load the contract address from deployedAddress.json
  useEffect(() => {
    const fetchContractAddress = async () => {
      try {
        console.log("Fetching contract address...");
        const response = await fetch("/deployedAddress.json");
        const data = await response.json();
        console.log("Contract address loaded:", data.address);
        setContractAddress(data.address);
      } catch (error) {
        console.error("Failed to load contract address:", error);
      }
    };
  
    fetchContractAddress();
  }, []);

  const connectWallet = async () => {
    console.log("Checking for MetaMask...");
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }
  
    try {
      console.log("Requesting account access...");
      await window.ethereum.request({ method: "eth_requestAccounts" });
  
      console.log("Initializing provider...");
      const web3Provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await web3Provider.getSigner();
      const userAddress = await signer.getAddress();
      const userBalance = await contract.balanceOf(userAddress);
  
      console.log("Loading contract...");
      console.log("Loaded contractAddress in connectWallet:", contractAddress);
      if (!contractAddress) {
        alert("Contract address not loaded yet. Please try again.");
        return;
      }
  
      const nftContract = new ethers.Contract(contractAddress, CONTRACT_ABI, signer);
  
      console.log("Setting state...");
      setProvider(web3Provider);
      setSigner(signer);
      setContract(nftContract);
      setAccount(userAddress);
      setBalance(userBalance.toString());
      console.log("Wallet connected successfully!");
    } catch (error) {
      console.error("Error connecting wallet:", error);
      setNetworkError("Failed to connect wallet. Please try again.");
    }
  };

  const mintNFT = async () => {
    if (!contract) {
      alert("Connect your wallet first!");
      return;
    }

    try {
      const tx = await contract.createNFT();
      setTxHash(tx.hash);
      await tx.wait();
      alert("NFT minted successfully!");
      setTxHash(null);

      // Update balance after minting
      const userBalance = await contract.balanceOf(account);
      setBalance(userBalance.toString());
    } catch (error) {
      console.error(error);
      alert("Failed to mint NFT.");
    }
  };

  const transferTokens = async (to, amount) => {
    if (!contract) {
      alert("Connect your wallet first!");
      return;
    }

    try {
      setTransactionError(null);
      const tx = await contract.transferFrom(account, to, amount);
      setTxHash(tx.hash);
      await tx.wait();
      alert("Tokens transferred successfully!");
      setTxHash(null);

      // Update balance after transfer
      const userBalance = await contract.balanceOf(account);
      setBalance(userBalance.toString());
    } catch (error) {
      console.error(error);
      setTransactionError(error.message);
    }
  };

  if (!window.ethereum) {
    return <NoWalletDetected />;
  }

  return (
    <div className="App">
      {!account ? (
        <ConnectWallet
          connectWallet={connectWallet}
          networkError={networkError}
          dismiss={() => setNetworkError(null)}
        />
      ) : (
        <div className="container">
          <h1>Welcome to the NFT Wallet</h1>
          <p>Connected as: {account}</p>
          <p>Your Balance: {balance || "Loading..."}</p>
          {txHash && <WaitingForTransactionMessage txHash={txHash} />}
          {transactionError && (
            <TransactionErrorMessage
              message={transactionError}
              dismiss={() => setTransactionError(null)}
            />
          )}
          <button className="btn btn-primary" onClick={mintNFT}>
            Mint NFT
          </button>
          <hr />
          {balance > 0 ? (
            <Transfer transferTokens={transferTokens} tokenSymbol="NFT" />
          ) : (
            <NoTokensMessage selectedAddress={account} onMint={mintNFT} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;