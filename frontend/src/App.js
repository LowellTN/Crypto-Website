import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ABI } from "./contractConfig";
import { ConnectWallet } from "./components/ConnectWallet";
import { WaitingForTransactionMessage } from "./components/WaitingForTransactionMessage";
import { Transfer } from "./components/Transfer";
import { Account } from "./components/Account";
import { TransactionErrorMessage } from "./components/TransactionErrorMessage";
import { NoWalletDetected } from "./components/NoWalletDetected";
import { NoTokensMessage } from "./components/NoTokensMessage";
import { NetworkErrorMessage } from "./components/NetworkErrorMessage";
import { Loading } from "./components/Loading";
import { TabNavigation } from "./components/TabNavigation";
import "./components/style/App.css";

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
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("nfts");

  // Define tabs for navigation - always show these tabs
  const tabs = [
    { id: "nfts", label: "My NFTs", icon: "🖼️" },
    { id: "account", label: "My Account", icon: "👤" },
    { id: "transfer", label: "Transfer NFT", icon: "🔄" }
  ];

  // Load the contract address from deployedAddress.json
  useEffect(() => {
    const fetchContractAddress = async () => {
      try {
        console.log("Fetching contract address...");
        const response = await fetch("/deployedAddress.json");
        const data = await response.json();
        console.log("Contract address loaded:", data.address);
        setContractAddress(data.address);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load contract address:", error);
        setLoading(false);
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
      const network = await web3Provider.getNetwork();
      const userSigner = await web3Provider.getSigner();
      const userAddress = await userSigner.getAddress();
  
      console.log("Loading contract...");
      console.log("Loaded contractAddress in connectWallet:", contractAddress);
      if (!contractAddress) {
        alert("Contract address not loaded yet. Please try again.");
        return;
      }
  
      const nftContract = new ethers.Contract(contractAddress, CONTRACT_ABI, userSigner);
      const userBalance = await nftContract.balanceOf(userAddress);
  
      console.log("Setting state...");
      setProvider(web3Provider);
      setSigner(userSigner);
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
    if (!contract || !signer) {
      alert("Connect your wallet first!");
      return;
    }

    try {
      const tx = await contract.createNFT();
      setTxHash(tx.hash);
      await tx.wait();
      alert("NFT minted successfully!");
      setTxHash(null);

      // Always get the latest address from signer
      const userAddress = await signer.getAddress();
      const userBalance = await contract.balanceOf(userAddress);
      setBalance(userBalance.toString());
    } catch (error) {
      console.error(error);
      alert("Failed to mint NFT.");
    }
  };

  const transferTokens = async (to, tokenId) => {
    if (!contract || !signer) {
      alert("Connect your wallet first!");
      return;
    }

    try {
      setTransactionError(null);
      
      // Get the latest address from signer
      const from = await signer.getAddress();
      
      const tx = await contract.transferFrom(from, to, tokenId);
      setTxHash(tx.hash);
      await tx.wait();
      alert("NFT transferred successfully!");
      setTxHash(null);

      // Update balance after transfer
      const userBalance = await contract.balanceOf(from);
      setBalance(userBalance.toString());
    } catch (error) {
      console.error(error);
      setTransactionError(error.message);
    }
  };

  const refreshBalance = async () => {
    if (!contract || !signer) {
      return;
    }

    try {
      const userAddress = await signer.getAddress();
      const userBalance = await contract.balanceOf(userAddress);
      setBalance(userBalance.toString());
      console.log("Balance refreshed:", userBalance.toString());
    } catch (error) {
      console.error("Error refreshing balance:", error);
    }
  };

  console.log("Contract address at app start:", contractAddress);

  if (loading) {
    return <Loading />;
  }

  if (!window.ethereum) {
    return <NoWalletDetected />;
  }

  return (
    <div className="app-container">
      {!account ? (
        <ConnectWallet
          connectWallet={connectWallet}
          networkError={networkError}
          dismiss={() => setNetworkError(null)}
        />
      ) : (
        <div className="dashboard">
          <div className="dashboard-header">
            <h1>NFT Wallet Dashboard</h1>
            <div className="wallet-info">
              <div className="wallet-address">
                <span className="wallet-label">Connected:</span> 
                {account.slice(0, 6)}...{account.slice(-4)}
              </div>
              <div className="wallet-balance">
                <span className="wallet-label">NFT Balance:</span> {balance || "0"}
              </div>
              <button className="mint-button" onClick={mintNFT}>
                Mint New NFT
              </button>
            </div>
          </div>
          
          {txHash && <WaitingForTransactionMessage txHash={txHash} />}
          
          {transactionError && (
            <TransactionErrorMessage
              message={transactionError}
              dismiss={() => setTransactionError(null)}
            />
          )}
          
          {/* ALWAYS SHOW TABS - THIS IS THE KEY CHANGE */}
          <div className="dashboard-content">
            <TabNavigation 
              tabs={tabs} 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
            
            <div className="tab-content">
              {/* THEN CONDITIONALLY SHOW CONTENT INSIDE THE TABS */}
              {activeTab === "nfts" && (
                parseInt(balance) === 0 ? (
                  <NoTokensMessage selectedAddress={account} onMint={mintNFT} />
                ) : (
                  <div className="nft-gallery">
                    {/* Your NFT display code */}
                    <h3>My NFTs</h3>
                    <p>NFT display will go here...</p>
                  </div>
                )
              )}
              
              {activeTab === "account" && (
                <Account 
                  account={account} 
                  balance={balance} 
                  contract={contract} 
                />
              )}
              
              {activeTab === "transfer" && (
                <Transfer 
                  transferTokens={transferTokens} 
                  tokenSymbol="NFT" 
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;