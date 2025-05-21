import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers'; // Add this import
import './style/Marketplace.css';

export function Marketplace({ contract, account }) {
  const [listedNFTs, setListedNFTs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [price, setPrice] = useState('');
  const [selectedTokenForListing, setSelectedTokenForListing] = useState('');
  const [ownedTokens, setOwnedTokens] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Function to refresh marketplace data
  const refreshMarketplace = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // Fetch owned tokens for listing
  useEffect(() => {
    const fetchOwnedTokens = async () => {
      if (!contract || !account) return;
      
      try {
        const balance = await contract.balanceOf(account);
        const tokens = [];
        
        // Check if tokenOfOwnerByIndex exists
        if (typeof contract.tokenOfOwnerByIndex !== 'function') {
          // Fallback method to check token ownership
          const maxTokens = 10; // Check first 10 tokens
          
          for (let i = 0; i < maxTokens; i++) {
            try {
              const owner = await contract.ownerOf(i);
              if (owner.toLowerCase() === account.toLowerCase()) {
                tokens.push({
                  id: i.toString(),
                  image: getImageForToken(i.toString())
                });
              }
            } catch (err) {
              // Token might not exist, continue
            }
          }
        } else {
          // Original enumeration code
          for (let i = 0; i < balance; i++) {
            try {
              const tokenId = await contract.tokenOfOwnerByIndex(account, i);
              tokens.push({
                id: tokenId.toString(),
                image: getImageForToken(tokenId.toString())
              });
            } catch (err) {
              console.error("Error getting token:", err);
            }
          }
        }
        
        setOwnedTokens(tokens);
      } catch (err) {
        console.error("Error fetching owned tokens:", err);
      }
    };

    fetchOwnedTokens();
  }, [contract, account, refreshTrigger]);

  // Fetch all tokens listed for sale
  useEffect(() => {
    const fetchListedNFTs = async () => {
      if (!contract) return;
      
      try {
        setLoading(true);
        const tokenCounter = await contract.tokenCounter();
        const listed = [];
        
        for (let i = 0; i < tokenCounter; i++) {
          try {
            const sale = await contract.tokenSales(i);
            if (sale.price.toString() !== '0') {
              listed.push({
                id: i.toString(),
                price: sale.price.toString(),
                seller: sale.seller,
                image: getImageForToken(i.toString())
              });
            }
          } catch (err) {
            console.error("Error getting token sale:", err);
          }
        }
        
        setListedNFTs(listed);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching listed NFTs:", err);
        setLoading(false);
      }
    };

    fetchListedNFTs();
  }, [contract, refreshTrigger]);

  // Function to get image for a token
  const getImageForToken = (tokenId) => {
    // Map tokenId to image in the Rubber Ducks folder
    // This is a simple implementation - you can make it more sophisticated
    const id = parseInt(tokenId) % 10; // Using modulo for demo purposes
    return `/rubber-ducks/${id}.jpg`;
  };

  // Function to list an NFT for sale
  const listNFT = async () => {
    if (!selectedTokenForListing || !price) {
      alert("Please select a token and enter a price");
      return;
    }
    
    try {
      const priceInWei = ethers.utils.parseEther(price);
      const tx = await contract.listForSale(selectedTokenForListing, priceInWei);
      await tx.wait();
      alert(`NFT #${selectedTokenForListing} listed for ${price} ETH`);
      refreshMarketplace();
      setSelectedTokenForListing('');
      setPrice('');
    } catch (err) {
      console.error("Error listing NFT:", err);
      alert(`Error listing NFT: ${err.message}`);
    }
  };

  // Function to buy an NFT
  const buyNFT = async (tokenId, price) => {
    try {
      const tx = await contract.buyToken(tokenId, { value: price });
      await tx.wait();
      alert(`Successfully purchased NFT #${tokenId}!`);
      refreshMarketplace();
    } catch (err) {
      console.error("Error buying NFT:", err);
      alert(`Error buying NFT: ${err.message}`);
    }
  };

  return (
    <div className="marketplace-container">
      <h2>NFT Marketplace</h2>
      
      {/* Sell NFT Section */}
      <div className="sell-nft-section">
        <h3>List Your NFT for Sale</h3>
        {ownedTokens.length > 0 ? (
          <div className="list-form">
            <div className="form-group">
              <label>Select NFT:</label>
              <select 
                value={selectedTokenForListing} 
                onChange={(e) => setSelectedTokenForListing(e.target.value)}
              >
                <option value="">Select an NFT</option>
                {ownedTokens.map(token => (
                  <option key={token.id} value={token.id}>
                    DebuggingDuck #{token.id}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label>Price (ETH):</label>
              <input 
                type="number" 
                min="0.001"
                step="0.001"
                value={price} 
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.01"
              />
            </div>
            
            <button 
              className="list-button" 
              onClick={listNFT}
              disabled={!selectedTokenForListing || !price}
            >
              List for Sale
            </button>
          </div>
        ) : (
          <p>You don't have any NFTs available to sell</p>
        )}
      </div>
      
      {/* Buy NFT Section */}
      <div className="buy-nft-section">
        <h3>Available NFTs</h3>
        {loading ? (
          <p>Loading marketplace...</p>
        ) : listedNFTs.length > 0 ? (
          <div className="nft-grid">
            {listedNFTs.map(nft => (
              <div className="marketplace-nft-item" key={nft.id}>
                <div className="nft-image">
                  <img 
                    src={nft.image} 
                    alt={`DebuggingDuck #${nft.id}`} 
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/200x200?text=Duck+NFT";
                    }}
                  />
                </div>
                <div className="nft-details">
                  <h4>DebuggingDuck #{nft.id}</h4>
                  <p className="nft-price">
                    {ethers.utils.formatEther(nft.price)} ETH
                  </p>
                  <p className="nft-seller">
                    Seller: {nft.seller.slice(0, 6)}...{nft.seller.slice(-4)}
                  </p>
                  <button 
                    className="buy-button"
                    onClick={() => buyNFT(nft.id, nft.price)}
                    disabled={nft.seller.toLowerCase() === account.toLowerCase()}
                  >
                    {nft.seller.toLowerCase() === account.toLowerCase() 
                      ? "Your Listing" 
                      : "Buy Now"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No NFTs currently listed for sale</p>
        )}
      </div>
    </div>
  );
}